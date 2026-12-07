import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import { forwardRef } from 'react'

import { ChevronDown, X } from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { messages } from '../messages.js'
import type { ComboboxClearProps, ComboboxTriggerProps } from '../types.js'

export const ComboboxTrigger = forwardRef<HTMLButtonElement, ComboboxTriggerProps>(
  function ComboboxTrigger({ children, className, ...props }, ref) {
    const text = useMessages(messages)

    return (
      <BaseCombobox.Trigger
        ref={ref}
        data-icon-press=""
        className={classNames('frontier-combobox__trigger', className)}
        aria-label={props['aria-label'] ?? text.showOptions}
        {...props}
      >
        {children ?? <ChevronDown aria-hidden="true" />}
      </BaseCombobox.Trigger>
    )
  },
)

export const ComboboxClear = forwardRef<HTMLButtonElement, ComboboxClearProps>(
  function ComboboxClear({ children, className, ...props }, ref) {
    const text = useMessages(messages)

    return (
      <BaseCombobox.Clear
        ref={ref}
        className={classNames('frontier-combobox__clear', className)}
        aria-label={props['aria-label'] ?? text.clearSelection}
        {...props}
      >
        {children ?? <X aria-hidden="true" />}
      </BaseCombobox.Clear>
    )
  },
)
