import { forwardRef } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { Shortcut } from '../../shortcut/shortcut.js'
import { messages } from '../messages.js'
import type { CommandFooterProps } from '../types.js'

export const CommandFooter = forwardRef<HTMLDivElement, CommandFooterProps>(function CommandFooter(
  { children, className, ...props },
  ref,
) {
  const text = useMessages(messages)

  return (
    <div {...props} ref={ref} className={classNames('m4x-command__footer', className)}>
      {children ?? (
        <>
          {text.open}
          <Shortcut>↵</Shortcut>
        </>
      )}
    </div>
  )
})
