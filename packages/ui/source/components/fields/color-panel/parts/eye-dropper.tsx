import { type ReactElement, useSyncExternalStore } from 'react'

import { Pipette } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/button.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { useColorControl } from '../context.js'
import { parseColor } from '../helpers/color.js'
import { messages } from '../messages.js'
import type { ColorEyeDropperProps } from '../types.js'

/** The browser's eyedropper, which TypeScript's DOM types do not describe yet. */
type EyeDropperConstructor = new () => { open: () => Promise<{ sRGBHex: string }> }

function getEyeDropper(): EyeDropperConstructor | undefined {
  if (typeof window === 'undefined') {
    return undefined
  }

  const candidate: unknown = Reflect.get(window, 'EyeDropper')

  return typeof candidate === 'function' ? (candidate as EyeDropperConstructor) : undefined
}

function subscribe(): () => void {
  return () => undefined
}

export function ColorPanelEyeDropper({
  className,
  disabled = false,
  onClick,
  ...props
}: ColorEyeDropperProps): ReactElement | null {
  const text = useMessages(messages)

  const supported = useSyncExternalStore(
    subscribe,
    () => getEyeDropper() !== undefined,
    () => false,
  )
  const control = useColorControl({ disabled })

  if (!supported) {
    return null
  }

  function pick(): void {
    const EyeDropper = getEyeDropper()
    if (!EyeDropper) {
      return
    }

    new EyeDropper().open().then(
      ({ sRGBHex }) => {
        const parsed = parseColor(sRGBHex)
        if (parsed) {
          control.setColor({ ...parsed, alpha: control.color.alpha })
        }
      },
      // People close the eyedropper with Escape, which rejects the promise. Nothing to do.
      () => undefined,
    )
  }

  return (
    <Button
      aria-label={text.pickFromScreen}
      {...props}
      className={classNames('m4x-color-eye-dropper', className)}
      disabled={control.disabled}
      size="icon"
      variant="outline"
      onClick={(event) => {
        onClick?.(event)

        if (!event.defaultPrevented) {
          pick()
        }
      }}
    >
      <Pipette aria-hidden="true" />
    </Button>
  )
}
