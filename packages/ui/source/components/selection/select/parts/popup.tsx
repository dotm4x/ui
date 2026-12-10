import { Select as BaseSelect } from '@base-ui/react/select'
import { forwardRef, useEffect, useState } from 'react'

import { durationEnter } from '../../../../styles/motion.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { AutoSize } from '../../../internal/primitives/auto-size/auto-size.js'
import { FloatingPopup } from '../../../internal/primitives/floating-popup/floating-popup.js'
import { StaggerOptions } from '../../../internal/primitives/stagger-options/stagger-options.js'
import { focusLastEnabledOptionOnEnd } from '../helpers/keyboard.js'
import type { SelectContentProps, SelectListProps } from '../types.js'

/** Whether the entry of the list is over: its options come in with their own animation first. */
function useEntered(): boolean {
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setEntered(true)
    }, durationEnter * 2000)

    return () => {
      window.clearTimeout(timeout)
    }
  }, [])

  return entered
}

export const SelectContent = forwardRef<HTMLDivElement, SelectContentProps>(function SelectContent(
  {
    side = 'bottom',
    align = 'start',
    sideOffset = 4,
    alignOffset,
    className,
    children,
    onKeyDownCapture,
    ...props
  },
  ref,
) {
  return (
    <FloatingPopup
      Portal={BaseSelect.Portal}
      Positioner={BaseSelect.Positioner}
      Popup={BaseSelect.Popup}
      placement={{ side, align, sideOffset, alignOffset }}
      positionerClassName="m4x-select__positioner"
      positionerProps={{ alignItemWithTrigger: false }}
      popupProps={{
        ...props,
        ref,
        className: classNames('m4x-select__popup m4x-option-popup m4x-floating-surface', className),
        onKeyDownCapture: (event) => {
          focusLastEnabledOptionOnEnd(event)
          onKeyDownCapture?.(event)
        },
        children: (
          <>
            <StaggerOptions />
            <AnimatedHighlight />
            {children}
          </>
        ),
      }}
    />
  )
})

export const SelectList = forwardRef<HTMLDivElement, SelectListProps>(function SelectList(
  { className, ...props },
  ref,
) {
  const entered = useEntered()

  // The list animates its height as the search takes options away, and the field above stays put.
  return (
    <AutoSize animate={entered} axis="vertical" className="m4x-select__list-container">
      <BaseSelect.List
        ref={ref}
        className={classNames('m4x-select__list m4x-option-list', className)}
        {...props}
      />
    </AutoSize>
  )
})
