import { Children, forwardRef, isValidElement, useRef } from 'react'

import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { useHighlightTarget } from '../../../internal/primitives/animated-highlight/use-highlight-target.js'
import { Sheet } from '../../sheet/sheet.js'
import { sidebarContext } from '../context.js'
import { sidebarHighlightSelector } from '../helpers/highlight.js'
import { useSidebarRoot } from '../hooks/use-sidebar-root.js'
import type { TSidebarInsetProps, TSidebarRootProps } from '../types.js'

export const SidebarInsetElement = forwardRef<HTMLDivElement, TSidebarInsetProps>(
  function SidebarInsetElement({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={['frontier-sidebar__inset', className].filter(Boolean).join(' ')}
      />
    )
  },
)

export const SidebarRoot = forwardRef<HTMLDivElement, TSidebarRootProps>(function SidebarRoot(
  {
    open,
    defaultOpen = true,
    onOpenChange,
    keyboardShortcut = 'b',
    contained = false,
    label = 'Sidebar',
    className,
    style,
    children,
    ...props
  },
  ref,
) {
  const sidebarRef = useRef<HTMLElement | null>(null)
  const {
    sidebarId,
    mobileState,
    openState,
    mobileOpen,
    setMobileOpen,
    setOpen,
    toggleSidebar,
    mobileSheetStyle,
  } = useSidebarRoot({
    open,
    defaultOpen,
    onOpenChange,
    keyboardShortcut,
  })
  const { handlePointerOver, handlePointerLeave, handleFocusCapture, handleBlurCapture } =
    useHighlightTarget({
      enabled: true,
      containerRef: sidebarRef,
      selector: sidebarHighlightSelector,
    })

  const context = {
    open: openState,
    mobile: mobileState,
    mobileOpen,
    sidebarId,
    setOpen,
    setMobileOpen,
    toggleSidebar,
  }
  const layoutChildren = Children.toArray(children)
  const sidebarChildren = layoutChildren.filter(
    (child) => !isValidElement(child) || child.type !== SidebarInsetElement,
  )
  const insetChildren = layoutChildren.filter(
    (child) => isValidElement(child) && child.type === SidebarInsetElement,
  )
  const classes = ['frontier-sidebar-layout', className].filter(Boolean).join(' ')

  const sidebar = (
    <nav
      ref={sidebarRef}
      id={sidebarId}
      aria-label={label}
      data-state={mobileState || openState ? 'expanded' : 'collapsed'}
      data-collapsible={mobileState || openState ? 'none' : 'icon'}
      className="frontier-sidebar"
      onPointerOver={handlePointerOver}
      onPointerLeave={handlePointerLeave}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
    >
      <AnimatedHighlight className="frontier-sidebar__highlight" followTargetShape />
      {sidebarChildren}
    </nav>
  )

  return (
    <sidebarContext.Provider value={context}>
      <div
        {...props}
        ref={ref}
        className={classes}
        data-contained={contained || undefined}
        data-state={openState ? 'expanded' : 'collapsed'}
        data-mobile={mobileState ? 'true' : undefined}
        style={{ ...style }}
      >
        {mobileState ? (
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen} side="left">
            <Sheet.Content
              className="frontier-sidebar__mobile-sheet"
              showCloseButton={false}
              aria-label={label}
              style={mobileSheetStyle}
            >
              {sidebar}
            </Sheet.Content>
          </Sheet>
        ) : (
          sidebar
        )}
        {insetChildren}
      </div>
    </sidebarContext.Provider>
  )
})
