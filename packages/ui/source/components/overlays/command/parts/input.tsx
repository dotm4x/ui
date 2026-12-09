import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete'
import { forwardRef } from 'react'

import { Search } from '../../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { messages } from '../messages.js'
import type { CommandInputProps } from '../types.js'

export const CommandInput = forwardRef<HTMLInputElement, CommandInputProps>(function CommandInput(
  { className, ...props },
  ref,
) {
  const text = useMessages(messages)

  return (
    <div className={classNames('m4x-command__input', className)}>
      <Search aria-hidden="true" />
      <BaseAutocomplete.Input
        ref={ref}
        aria-label={text.search}
        placeholder={text.search}
        className="m4x-command__field"
        {...props}
      />
    </div>
  )
})
