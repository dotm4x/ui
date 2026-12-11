import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import { Children, forwardRef, isValidElement, type ReactNode, useLayoutEffect } from 'react'

import { X } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/button.js'
import { ScrollArea } from '../../../content/scroll-area/index.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { useSheetContext } from '../context.js'
import { useSheetPopupRegistration } from '../hooks/use-sheet-stack.js'
import { messages } from '../messages.js'
import type { SheetContentProps } from '../types.js'

import { SheetFooter, SheetHeader } from './sections.js'

/**
 * Separates `Sheet.Header` and `Sheet.Footer` from the remaining content, so
 * they stay outside the scroll container wherever a consumer places them.
 */
function partitionSheetChildren(children: ReactNode) {
  const headers: ReactNode[] = []
  const body: ReactNode[] = []
  const footers: ReactNode[] = []

  for (const child of Children.toArray(children)) {
    if (isValidElement(child) && child.type === SheetHeader) {
      headers.push(child)
    } else if (isValidElement(child) && child.type === SheetFooter) {
      footers.push(child)
    } else {
      body.push(child)
    }
  }

  return { headers, body, footers }
}

export const SheetContent = forwardRef<HTMLDivElement, SheetContentProps>(function SheetContent(
  {
    size = 'medium',
    showCloseButton = true,
    closeOnBackdropClick = true,
    floating = false,
    surface,
    blur,
    elevation,
    radius,
    className,
    children,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)

  const { closeOnBackdropClickRef, side, stackEntry } = useSheetContext('Sheet.Content')
  useLayoutEffect(() => {
    closeOnBackdropClickRef.current = closeOnBackdropClick
  }, [closeOnBackdropClick, closeOnBackdropClickRef])

  const setPopupElement = useSheetPopupRegistration(stackEntry, ref)

  const classes = [
    'm4x-sheet',
    `m4x-sheet--${side}`,
    `m4x-sheet--${size}`,
    floating && 'm4x-sheet--floating',
    surface && `m4x-sheet--surface-${surface}`,
    blur && `m4x-sheet--blur-${blur}`,
    elevation && `m4x-sheet--elevation-${elevation}`,
    radius && `m4x-sheet--radius-${radius}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const { headers, body, footers } = partitionSheetChildren(children)
  const closeButton = showCloseButton ? (
    <BaseDrawer.Close
      render={
        <Button
          data-icon-hover=""
          variant="ghost"
          size="icon"
          className="m4x-sheet__close-button"
          aria-label={text.close}
        />
      }
    >
      <X aria-hidden="true" />
    </BaseDrawer.Close>
  ) : null

  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop className="m4x-sheet__backdrop" />
      <BaseDrawer.Viewport className="m4x-sheet__viewport">
        <BaseDrawer.Popup {...props} ref={setPopupElement} className={classes}>
          {headers}
          <BaseDrawer.Content className="m4x-sheet__body">
            <ScrollArea className="m4x-sheet__scroll" edgeEffect="blur" scrollbar="auto">
              <div className="m4x-sheet__stack">{body}</div>
            </ScrollArea>
          </BaseDrawer.Content>
          {footers}
          {headers.length > 0
            ? closeButton
            : closeButton && <div className="m4x-sheet__toolbar">{closeButton}</div>}
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  )
})
