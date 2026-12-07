import { Select as BaseSelect } from '@base-ui/react/select'
import { forwardRef, useEffect, useRef } from 'react'

import { ChevronDown } from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { swapValue } from '../../../internal/helpers/swap-value.js'
import { AutoSize } from '../../../internal/primitives/auto-size/auto-size.js'
import type {
  SelectIconProps,
  SelectLabelProps,
  SelectTriggerProps,
  SelectValueProps,
} from '../types.js'

export const SelectLabel = forwardRef<HTMLDivElement, SelectLabelProps>(function SelectLabel(
  { className, ...props },
  ref,
) {
  return (
    <BaseSelect.Label
      ref={ref}
      className={classNames('frontier-select__label', className)}
      {...props}
    />
  )
})

export const SelectTrigger = forwardRef<HTMLButtonElement, SelectTriggerProps>(
  function SelectTrigger({ className, ...props }, ref) {
    return (
      <BaseSelect.Trigger
        ref={ref}
        data-icon-press=""
        className={classNames('frontier-select__trigger frontier-field__box', className)}
        {...props}
      />
    )
  },
)

export const SelectValue = forwardRef<HTMLSpanElement, SelectValueProps>(function SelectValue(
  { className, ...props },
  ref,
) {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = (): HTMLElement | null | undefined =>
      container.current?.querySelector<HTMLElement>('.frontier-select__value')
    let shown = element()?.textContent ?? ''
    let end: (() => void) | undefined
    const observer = new MutationObserver(() => {
      const value = element()
      const text = value?.textContent ?? ''

      // The swap adds its own layer here, which leaves the value as it was.
      if (value && text !== shown) {
        end?.()
        end = swapValue(value, shown, text)
        shown = text
      }
    })

    if (container.current) {
      observer.observe(container.current, { characterData: true, childList: true, subtree: true })
    }

    return () => {
      observer.disconnect()
      end?.()
    }
  }, [])

  return (
    <AutoSize ref={container} axis="horizontal" className="frontier-select__value-container">
      <BaseSelect.Value
        ref={ref}
        className={classNames('frontier-select__value', className)}
        {...props}
      />
    </AutoSize>
  )
})

export const SelectIcon = forwardRef<HTMLSpanElement, SelectIconProps>(function SelectIcon(
  { className, children, ...props },
  ref,
) {
  return (
    <BaseSelect.Icon
      ref={ref}
      className={classNames('frontier-select__icon', className)}
      {...props}
    >
      {children ?? <ChevronDown aria-hidden="true" />}
    </BaseSelect.Icon>
  )
})
