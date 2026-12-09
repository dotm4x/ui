import { type ChangeEvent, forwardRef, useId } from 'react'

import { Collapsible } from '../../../content/collapsible/index.js'
import { useRadioGroupContext } from '../context.js'
import type { RadioGroupItemProps } from '../types.js'

export const RadioGroupItem = forwardRef<HTMLInputElement, RadioGroupItemProps>(
  function RadioGroupItem(
    {
      className,
      description,
      disabled: itemDisabled = false,
      children,
      id,
      label,
      onChange,
      value,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) {
    const group = useRadioGroupContext('RadioGroupItem')
    const generatedId = useId()
    const inputId = id ?? generatedId
    const descriptionId = description ? `${inputId}-description` : undefined
    const describedBy = [ariaDescribedBy, descriptionId].filter(Boolean).join(' ') || undefined
    const disabled = group.disabled || itemDisabled
    const chosen = group.selectedValue === value

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      onChange?.(event)
      group.onSelect(value)
    }

    return (
      <div className="m4x-radio-group__item" data-disabled={disabled || undefined}>
        <label className="m4x-radio-group__option" htmlFor={inputId}>
          <span className="m4x-radio-group__control">
            <input
              {...props}
              ref={ref}
              id={inputId}
              type="radio"
              name={group.name}
              value={value}
              className={['m4x-radio-group__input', className].filter(Boolean).join(' ')}
              checked={group.selectedValue === value}
              onChange={handleChange}
              disabled={disabled}
              required={group.required}
              aria-describedby={describedBy}
            />
            <span className="m4x-radio-group__indicator" aria-hidden="true" />
          </span>
          {label && <span className="m4x-radio-group__text">{label}</span>}
        </label>
        {description && (
          <span className="m4x-radio-group__item-description" id={descriptionId}>
            {description}
          </span>
        )}
        {children && (
          <Collapsible open={chosen}>
            <Collapsible.Content>
              <fieldset className="m4x-radio-group__nested" disabled={!chosen} inert={!chosen}>
                {children}
              </fieldset>
            </Collapsible.Content>
          </Collapsible>
        )}
      </div>
    )
  },
)
