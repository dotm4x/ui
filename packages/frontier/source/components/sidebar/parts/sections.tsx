import { forwardRef } from 'react'

import { CurrentRail } from '../../../internal/primitives/current-rail/current-rail.js'
import { Button } from '../../button/button.js'
import type {
  SidebarBrandProps,
  SidebarContentProps,
  SidebarFooterProps,
  SidebarGroupActionProps,
  SidebarGroupContentProps,
  SidebarGroupLabelProps,
  SidebarGroupProps,
  SidebarHeaderProps,
} from '../types.js'

const currentItemSelector =
  '.frontier-sidebar__item[data-active="true"], .frontier-sidebar__item[aria-current="page"]'

/** Inside a closed submenu, the marker stays on the outermost trigger that can be seen. */
function visibleRow(row: HTMLElement): HTMLElement {
  let visible = row
  let submenu = row.closest('.frontier-sidebar__submenu')

  while (submenu) {
    const trigger = submenu.querySelector<HTMLElement>('.frontier-sidebar__submenu-trigger')
    if (trigger?.getAttribute('aria-expanded') === 'false') {
      visible = trigger
    }

    submenu = submenu.parentElement?.closest('.frontier-sidebar__submenu') ?? null
  }

  return visible
}

export const SidebarHeader = forwardRef<HTMLDivElement, SidebarHeaderProps>(function SidebarHeader(
  { className, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={['frontier-sidebar__header', className].filter(Boolean).join(' ')}
    />
  )
})

export const SidebarBrand = forwardRef<HTMLDivElement, SidebarBrandProps>(function SidebarBrand(
  { icon, children, className, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={['frontier-sidebar__brand', className].filter(Boolean).join(' ')}
    >
      {icon && (
        <span className="frontier-sidebar__brand-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="frontier-sidebar__brand-label" data-sidebar="brand-label">
        {children}
      </span>
    </div>
  )
})

export const SidebarContent = forwardRef<HTMLDivElement, SidebarContentProps>(
  function SidebarContent({ children, className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={['frontier-sidebar__content', className].filter(Boolean).join(' ')}
      >
        {children}
        <CurrentRail resolve={visibleRow} selector={currentItemSelector} />
      </div>
    )
  },
)

export const SidebarGroup = forwardRef<HTMLElement, SidebarGroupProps>(function SidebarGroup(
  { className, ...props },
  ref,
) {
  return (
    <section
      {...props}
      ref={ref}
      className={['frontier-sidebar__group', className].filter(Boolean).join(' ')}
    />
  )
})

export const SidebarGroupLabel = forwardRef<HTMLHeadingElement, SidebarGroupLabelProps>(
  function SidebarGroupLabel({ className, ...props }, ref) {
    return (
      <h2
        {...props}
        ref={ref}
        data-sidebar="group-label"
        className={['frontier-sidebar__group-label', className].filter(Boolean).join(' ')}
      />
    )
  },
)

export const SidebarGroupAction = forwardRef<HTMLButtonElement, SidebarGroupActionProps>(
  function SidebarGroupAction({ className, ...props }, ref) {
    return (
      <Button
        {...props}
        ref={ref}
        data-sidebar="group-action"
        variant="ghost"
        size="icon-small"
        className={['frontier-sidebar__group-action', className].filter(Boolean).join(' ')}
      />
    )
  },
)

export const SidebarGroupContent = forwardRef<HTMLDivElement, SidebarGroupContentProps>(
  function SidebarGroupContent({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={['frontier-sidebar__group-content', className].filter(Boolean).join(' ')}
      />
    )
  },
)

export const SidebarFooter = forwardRef<HTMLDivElement, SidebarFooterProps>(function SidebarFooter(
  { className, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={['frontier-sidebar__footer', className].filter(Boolean).join(' ')}
    />
  )
})
