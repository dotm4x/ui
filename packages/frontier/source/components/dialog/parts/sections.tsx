import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { forwardRef } from 'react'

import { useDialogContext } from '../context.js'
import type {
  DialogDescriptionProps,
  DialogFooterProps,
  DialogHeaderProps,
  DialogTitleProps,
} from '../types.js'

export const DialogHeader = forwardRef<HTMLDivElement, DialogHeaderProps>(function DialogHeader(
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

export const DialogTitle = forwardRef<HTMLHeadingElement, DialogTitleProps>(function DialogTitle(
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

export const DialogDescription = forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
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

export const DialogFooter = forwardRef<HTMLDivElement, DialogFooterProps>(function DialogFooter(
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
