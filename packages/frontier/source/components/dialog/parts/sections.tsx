import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { forwardRef } from 'react'

import { useDialogContext } from '../context.js'
import type {
  TDialogDescriptionProps,
  TDialogFooterProps,
  TDialogHeaderProps,
  TDialogTitleProps,
} from '../types.js'

export const DialogHeader = forwardRef<HTMLDivElement, TDialogHeaderProps>(function DialogHeader(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      {...props}
      className={['frontier-dialog__header', className].filter(Boolean).join(' ')}
    />
  )
})

export const DialogTitle = forwardRef<HTMLHeadingElement, TDialogTitleProps>(function DialogTitle(
  { className, ...props },
  ref,
) {
  useDialogContext('Dialog.Title')

  return (
    <BaseDialog.Title
      ref={ref}
      {...props}
      className={['frontier-dialog__title', className].filter(Boolean).join(' ')}
    />
  )
})

export const DialogDescription = forwardRef<HTMLParagraphElement, TDialogDescriptionProps>(
  function DialogDescription({ className, ...props }, ref) {
    useDialogContext('Dialog.Description')

    return (
      <BaseDialog.Description
        ref={ref}
        {...props}
        className={['frontier-dialog__description', className].filter(Boolean).join(' ')}
      />
    )
  },
)

export const DialogFooter = forwardRef<HTMLDivElement, TDialogFooterProps>(function DialogFooter(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      {...props}
      className={['frontier-dialog__footer', className].filter(Boolean).join(' ')}
    />
  )
})
