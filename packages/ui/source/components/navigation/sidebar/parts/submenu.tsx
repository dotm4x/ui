import { forwardRef, useEffect, useId, useState } from 'react'

import { ChevronDown } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/button.js'
import { Collapsible } from '../../../content/collapsible/collapsible.js'
import { Tooltip } from '../../../overlays/tooltip/tooltip.js'
import { useSidebarContext } from '../context.js'
import type { SidebarSubmenuItemProps, SidebarSubmenuProps } from '../types.js'

import { SidebarItem } from './menu.js'

// Longer than the last row of a submenu takes: its steps of delay plus the enter duration.
const staggerDuration = 600

export const SidebarSubmenu = forwardRef<HTMLDivElement, SidebarSubmenuProps>(
  function SidebarSubmenu(
    { label, icon, open, defaultOpen = false, onOpenChange, className, children, ...props },
    ref,
  ) {
    const {
      mobile,
      open: sidebarOpen,
      setOpen: setSidebarOpen,
    } = useSidebarContext('Sidebar.Submenu')
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
    const [beenOpened, setHasBeenOpened] = useState(false)
    const openState = open ?? uncontrolledOpen
    const submenuId = useId()

    // The stagger lasts only while the submenu moves. CSS animations start over when the sidebar is
    // inserted again, such as when a router carries it into the next page.
    useEffect(() => {
      if (!beenOpened) {
        return undefined
      }

      const timer = setTimeout(() => {
        setHasBeenOpened(false)
      }, staggerDuration)

      return () => {
        clearTimeout(timer)
      }
    }, [beenOpened, openState])

    const handleOpenChange = (nextOpen: boolean) => {
      // Armed by the first press, so a submenu open from the start does not play on load.
      setHasBeenOpened(true)

      if (open === undefined) {
        setUncontrolledOpen(nextOpen)
      }

      onOpenChange?.(nextOpen)
    }

    const handleClick = () => {
      if (!sidebarOpen && !mobile) {
        setSidebarOpen(true)
      } else {
        handleOpenChange(!openState)
      }
    }

    const trigger = (
      <Button
        variant="ghost"
        className="m4x-sidebar__submenu-trigger"
        data-sidebar="menu-button"
        aria-label={label}
        aria-expanded={openState && (sidebarOpen || mobile)}
        aria-controls={submenuId}
        onClick={handleClick}
      >
        {icon && (
          <span className="m4x-sidebar__item-icon" aria-hidden="true">
            {icon}
          </span>
        )}
        <span className="m4x-sidebar__item-label">{label}</span>
        <ChevronDown aria-hidden="true" className="m4x-sidebar__submenu-chevron" />
      </Button>
    )

    return (
      <Collapsible
        {...props}
        ref={ref}
        open={openState}
        onOpenChange={handleOpenChange}
        data-sidebar-stagger={beenOpened ? 'true' : undefined}
        className={['m4x-sidebar__submenu', className].filter(Boolean).join(' ')}
      >
        {/* Always wrapped, so opening the sidebar does not remount the trigger: its icon and its
            chevron keep their nodes and their transitions. */}
        <Tooltip content={label} side="right" disabled={sidebarOpen || mobile}>
          {trigger}
        </Tooltip>
        <Collapsible.Content id={submenuId} className="m4x-sidebar__submenu-content">
          <ul className="m4x-sidebar__submenu-list">{children}</ul>
        </Collapsible.Content>
      </Collapsible>
    )
  },
)

export const SidebarSubmenuItem = forwardRef<HTMLElement, SidebarSubmenuItemProps>(
  function SidebarSubmenuItem({ className, ...props }, ref) {
    return (
      <li className={['m4x-sidebar__submenu-item', className].filter(Boolean).join(' ')}>
        <SidebarItem {...props} ref={ref} />
      </li>
    )
  },
)
