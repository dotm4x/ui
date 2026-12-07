import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import { forwardRef } from 'react'

import { withConsumerClick } from '../../../internal/helpers/with-consumer-click.js'
import { Button } from '../../button/button.js'
import { useSheetContext } from '../context.js'
import type {
  SheetCloseProps,
  SheetDescriptionProps,
  SheetFooterProps,
  SheetHeaderProps,
  SheetTitleProps,
} from '../types.js'

export const SheetHeader = forwardRef<HTMLDivElement, SheetHeaderProps>(function SheetHeader(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      {...props}
      className={['frontier-sheet__header', className].filter(Boolean).join(' ')}
    />
  )
})

export const SheetTitle = forwardRef<HTMLHeadingElement, SheetTitleProps>(function SheetTitle(
  { className, ...props },
  ref,
) {
  useSheetContext('Sheet.Title')

  return (
    <BaseDrawer.Title
      ref={ref}
      {...props}
      className={['frontier-sheet__title', className].filter(Boolean).join(' ')}
    />
  )
})

export const SheetDescription = forwardRef<HTMLParagraphElement, SheetDescriptionProps>(
  function SheetDescription({ className, ...props }, ref) {
    useSheetContext('Sheet.Description')

    return (
      <BaseDrawer.Description
        ref={ref}
        {...props}
        className={['frontier-sheet__description', className].filter(Boolean).join(' ')}
      />
    )
  },
)

export const SheetFooter = forwardRef<HTMLDivElement, SheetFooterProps>(function SheetFooter(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      {...props}
      className={['frontier-sheet__footer', className].filter(Boolean).join(' ')}
    />
  )
})

export const SheetClose = forwardRef<HTMLButtonElement, SheetCloseProps>(function SheetClose(
  { onClick, ...props },
  ref,
) {
  useSheetContext('Sheet.Close')

  return (
    <BaseDrawer.Close
      ref={ref}
      render={
        <Button variant="outline" {...props} type="button" onClick={withConsumerClick(onClick)} />
      }
    />
  )
})
