import { forwardRef, useId, useState } from 'react'

import { Stack } from '../../../layout/stack/index.js'
import { checkboxGroupContext, type CheckboxGroupContextValue } from '../context.js'
import type { CheckboxGroupProps } from '../types.js'

export const CheckboxGroupRoot = forwardRef<HTMLFieldSetElement, CheckboxGroupProps>(
  function CheckboxGroup(
    {
      className,
      children,
      defaultValue,
      description,
      disabled = false,
      label,
      onValueChange,
      value,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) {
    const groupId = useId()
    const [uncontrolledValue, setUncontrolledValue] = useState<readonly string[]>(
      defaultValue ?? [],
    )
    const controlled = value !== undefined
    const selectedValues = controlled ? value : uncontrolledValue
    const descriptionId = description ? `${groupId}-description` : undefined
    const describedBy = [ariaDescribedBy, descriptionId].filter(Boolean).join(' ') || undefined

    const contextValue: CheckboxGroupContextValue = {
      selectedValues,
      disabled,
      onToggle: (itemValue, checked) => {
        const remainingValues = selectedValues.filter(
          (selectedValue) => selectedValue !== itemValue,
        )
        const nextValues = checked ? [...remainingValues, itemValue] : remainingValues

        if (!controlled) {
          setUncontrolledValue(nextValues)
        }

        onValueChange?.(nextValues)
      },
    }

    return (
      <checkboxGroupContext.Provider value={contextValue}>
        <fieldset
          {...props}
          ref={ref}
          className={['m4x-checkbox-group', className].filter(Boolean).join(' ')}
          aria-describedby={describedBy}
          disabled={disabled}
          data-disabled={disabled || undefined}
        >
          {label && <legend className="m4x-checkbox-group__label">{label}</legend>}
          {description && (
            <span className="m4x-checkbox-group__description" id={descriptionId}>
              {description}
            </span>
          )}
          <Stack gap={2}>{children}</Stack>
        </fieldset>
      </checkboxGroupContext.Provider>
    )
  },
)
