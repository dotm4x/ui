import { forwardRef, useState } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { stepperContext } from '../context.js'
import { messages } from '../messages.js'
import type { StepperRootProps } from '../types.js'

export const StepperRoot = forwardRef<HTMLDivElement, StepperRootProps>(function StepperRoot(
  {
    className,
    completedLabel: completedLabelProp,
    defaultValue = 1,
    onValueChange,
    orientation = 'horizontal',
    value,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const completedLabel = completedLabelProp ?? text.completed

  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
  const current = value ?? uncontrolledValue

  function select(next: number) {
    if (value === undefined) {
      setUncontrolledValue(next)
    }

    onValueChange?.(next)
  }

  return (
    <stepperContext.Provider
      value={{
        completedLabel,
        current,
        interactive: onValueChange !== undefined,
        orientation,
        select,
      }}
    >
      <div
        {...props}
        ref={ref}
        data-orientation={orientation}
        className={classNames('frontier-stepper', className)}
      />
    </stepperContext.Provider>
  )
})
