import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete'
import { forwardRef } from 'react'

import { Search } from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { Input } from '../../input/input.js'
import { messages } from '../messages.js'
import type { CommandInputProps } from '../types.js'

export const CommandInput = forwardRef<HTMLInputElement, CommandInputProps>(function CommandInput(
  { className, ...props },
  ref,
) {
  const text = useMessages(messages)

  return (
    <div className={classNames('frontier-command__input', className)}>
      <BaseAutocomplete.Input
        ref={ref}
        aria-label={text.search}
        placeholder={text.search}
        render={<Input leadingIcon={<Search aria-hidden="true" />} />}
        {...props}
      />
    </div>
  )
})
