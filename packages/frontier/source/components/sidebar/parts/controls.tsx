import { forwardRef } from 'react'

import { PanelLeft } from '../../../icons/index.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { Button } from '../../button/button.js'
import { useSidebarContext } from '../context.js'
import { messages } from '../messages.js'
import type { SidebarRailProps, SidebarTriggerProps } from '../types.js'

function resolveTriggerName(mobile: boolean, mobileOpen: boolean, open: boolean) {
  if (mobile) {
    return mobileOpen ? 'close' : 'open'
  }

  return open ? 'collapse' : 'expand'
}

export const SidebarTrigger = forwardRef<HTMLButtonElement, SidebarTriggerProps>(
  function SidebarTrigger(
    { 'aria-label': accessibleName, onClick, className, children, ...props },
    ref,
  ) {
    const text = useMessages(messages)
    const { open, mobile, mobileOpen, sidebarId, toggleSidebar } =
      useSidebarContext('Sidebar.Trigger')
    const expanded = mobile ? mobileOpen : open
    const defaultName = text[resolveTriggerName(mobile, mobileOpen, open)]

    return (
      <Button
        {...props}
        ref={ref}
        variant="ghost"
        size="icon"
        className={['frontier-sidebar__trigger', className].filter(Boolean).join(' ')}
        aria-label={accessibleName ?? defaultName}
        aria-expanded={expanded}
        aria-controls={sidebarId}
        onClick={(event) => {
          onClick?.(event)

          if (!event.defaultPrevented) {
            toggleSidebar()
          }
        }}
      >
        {children ?? <PanelLeft aria-hidden="true" className="frontier-sidebar__trigger-icon" />}
      </Button>
    )
  },
)

export const SidebarRail = forwardRef<HTMLButtonElement, SidebarRailProps>(function SidebarRail(
  { 'aria-label': accessibleNameProp, onClick, className, ...props },
  ref,
) {
  const text = useMessages(messages)
  const accessibleName = accessibleNameProp ?? text.toggle

  const { open, mobile, mobileOpen, sidebarId, toggleSidebar } = useSidebarContext('Sidebar.Rail')

  return (
    <Button
      {...props}
      ref={ref}
      variant="ghost"
      size="icon-small"
      className={['frontier-sidebar__rail', className].filter(Boolean).join(' ')}
      aria-label={accessibleName}
      aria-controls={sidebarId}
      aria-expanded={mobile ? mobileOpen : open}
      onClick={(event) => {
        onClick?.(event)

        if (!event.defaultPrevented) {
          toggleSidebar()
        }
      }}
    />
  )
})
