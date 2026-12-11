import { cloneElement, forwardRef, type MouseEvent, type ReactElement } from 'react'

import { ChevronLeft } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/button.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { triggerElement } from '../../../internal/helpers/trigger-element.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import {
  PageStack,
  PageStackPage,
  pageTargetAttribute,
  usePageStack,
} from '../../../internal/primitives/page-stack/page-stack.js'
import { messages } from '../messages.js'
import type { DialogPageProps, DialogPagesProps, DialogPageTriggerProps } from '../types.js'

import '../../../internal/styles/mirrored.css'

export function DialogPages({ className, ...props }: DialogPagesProps): ReactElement {
  return <PageStack {...props} className={classNames('m4x-dialog__pages', className)} />
}

export const DialogPage = forwardRef<HTMLHeadingElement, DialogPageProps>(function DialogPage(
  { children, className, id, title, ...props },
  ref,
) {
  const text = useMessages(messages)
  const { pop, stack } = usePageStack('Dialog.Page')
  const heading = `m4x-dialog-page-${id}`

  return (
    <PageStackPage
      {...props}
      aria-labelledby={title ? heading : undefined}
      className={classNames('m4x-dialog__page', className)}
      id={id}
      role="group"
    >
      {stack[0] !== id && (
        <div className="m4x-dialog__page-header">
          <Button
            aria-label={text.back}
            className="m4x-dialog__back-button"
            onClick={pop}
            size="icon"
            variant="ghost"
          >
            <ChevronLeft aria-hidden="true" className="m4x-mirrored" />
          </Button>
          {title && (
            <h2 ref={ref} className="m4x-dialog__title m4x-dialog__page-title" id={heading}>
              {title}
            </h2>
          )}
        </div>
      )}
      {children}
    </PageStackPage>
  )
})

export function DialogPageTrigger({ to, ...props }: DialogPageTriggerProps): ReactElement {
  const { push } = usePageStack('Dialog.PageTrigger')
  const element = triggerElement(props)
  const attributes = {
    [pageTargetAttribute]: to,
    onClick: (event: MouseEvent<HTMLButtonElement>) => {
      element.props.onClick?.(event)

      if (!event.defaultPrevented) {
        push(to)
      }
    },
  }

  return cloneElement(element, attributes)
}
