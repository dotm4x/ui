import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { forwardRef, useLayoutEffect } from 'react'

import { X } from '../../../icons/index.js'
import { omitUndefined } from '../../../internal/helpers/omit-undefined.js'
import { withConsumerClick } from '../../../internal/helpers/with-consumer-click.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { Button } from '../../button/button.js'
import { useDialogContext } from '../context.js'
import { messages } from '../messages.js'
import type { DialogCloseProps, DialogContentProps } from '../types.js'

export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(function DialogContent(
  {
    size = 'medium',
    showCloseButton = true,
    closeOnBackdropClick = true,
    initialFocus,
    className,
    children,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)

  const { closeOnBackdropClickRef } = useDialogContext('Dialog.Content')

  useLayoutEffect(() => {
    closeOnBackdropClickRef.current = closeOnBackdropClick
  }, [closeOnBackdropClick, closeOnBackdropClickRef])

  const classes = ['frontier-dialog', `frontier-dialog--${size}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="frontier-dialog__backdrop" />
      <BaseDialog.Popup
        {...props}
        {...omitUndefined({ initialFocus })}
        ref={ref}
        className={classes}
      >
        <div className="frontier-dialog__body">
          {children}
          {showCloseButton && (
            <BaseDialog.Close
              render={
                <Button
                  data-icon-press={undefined}
                  variant="ghost"
                  size="icon"
                  className="frontier-dialog__close-button"
                  aria-label={text.close}
                />
              }
            >
              <X aria-hidden="true" />
            </BaseDialog.Close>
          )}
        </div>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  )
})

export const DialogClose = forwardRef<HTMLButtonElement, DialogCloseProps>(function DialogClose(
  { onClick, ...props },
  ref,
) {
  useDialogContext('Dialog.Close')

  return (
    <BaseDialog.Close
      ref={ref}
      render={
        <Button variant="outline" {...props} type="button" onClick={withConsumerClick(onClick)} />
      }
    />
  )
})
