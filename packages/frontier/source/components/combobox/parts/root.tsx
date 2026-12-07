import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import { forwardRef, type ReactElement, type RefObject, useEffect, useMemo, useRef } from 'react'

import { swapValue } from '../../../internal/helpers/swap-value.js'
import { Input } from '../../input/input.js'
import type { ComboboxInputProps, ComboboxOption, ComboboxProps } from '../types.js'

export function ComboboxRoot({
  items,
  value,
  defaultValue,
  onValueChange,
  open,
  defaultOpen,
  onOpenChange,
  disabled,
  readOnly,
  required,
  name,
  children,
}: ComboboxProps): ReactElement {
  const collection = useMemo(
    () =>
      BaseCombobox.createItems<ComboboxOption, string>(items, {
        getValue: (option) => option.value,
        getLabel: (option) => option.label,
      }),
    [items],
  )

  return (
    <BaseCombobox.Root
      items={collection}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(nextValue) => onValueChange?.(nextValue)}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(nextOpen) => onOpenChange?.(nextOpen)}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
    >
      {children}
    </BaseCombobox.Root>
  )
}

function SwapOnSelect({
  value,
  group,
}: {
  value: unknown
  group: RefObject<HTMLDivElement | null>
}): null {
  const previous = useRef(value)
  const shown = useRef('')
  const end = useRef<() => void>(undefined)

  useEffect(() => {
    const input = group.current?.querySelector('input')

    if (!input) {
      return undefined
    }

    const typed = (): void => {
      end.current?.()
      shown.current = input.value
    }

    shown.current = input.value
    input.addEventListener('input', typed)

    return () => {
      input.removeEventListener('input', typed)
      end.current?.()
    }
  }, [group])

  useEffect(() => {
    const input = group.current?.querySelector('input')

    if (previous.current === value || !input) {
      return undefined
    }

    previous.current = value
    let frame = 0
    let waited = 0
    // Base UI writes the label of the new value some frames after this render.
    const check = (): void => {
      if (input.value !== shown.current) {
        end.current?.()
        end.current = swapValue(input, shown.current, input.value)
        shown.current = input.value
      } else if (waited++ < 30) {
        frame = requestAnimationFrame(check)
      }
    }

    frame = requestAnimationFrame(check)

    return () => {
      cancelAnimationFrame(frame)
    }
  }, [value, group])

  return null
}

export const ComboboxInput = forwardRef<HTMLInputElement, ComboboxInputProps>(
  function ComboboxInput(
    { children, className, description, error, invalid, label, leadingIcon, ...props },
    ref,
  ) {
    const group = useRef<HTMLDivElement>(null)

    // The popup takes the width of the group: the input alone is narrower than the field.
    return (
      <BaseCombobox.InputGroup ref={group} className="frontier-combobox__field">
        <BaseCombobox.Value>
          {(value: unknown) => <SwapOnSelect value={value} group={group} />}
        </BaseCombobox.Value>
        <BaseCombobox.Input
          ref={ref}
          className={className}
          render={
            <Input
              description={description}
              error={error}
              invalid={invalid}
              label={label}
              leadingIcon={leadingIcon}
              trailingIcon={children}
              trailingIconInteractive
            />
          }
          {...props}
        />
      </BaseCombobox.InputGroup>
    )
  },
)
