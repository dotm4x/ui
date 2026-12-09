import { useDirection } from '@base-ui/react/direction-provider'
import { Children, forwardRef, isValidElement, useRef } from 'react'

import { useMessages } from '../../../internal/i18n/messages.js'
import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { useHighlightTarget } from '../../../internal/primitives/animated-highlight/use-highlight-target.js'
import { Sheet } from '../../../overlays/sheet/sheet.js'
import { TooltipGroup } from '../../../overlays/tooltip/tooltip.js'
import { sidebarContext } from '../context.js'
import { sidebarHighlightSelector } from '../helpers/highlight.js'
import { useSidebarRoot } from '../hooks/use-sidebar-root.js'
import { messages } from '../messages.js'
import type { SidebarInsetProps, SidebarRootProps } from '../types.js'

export const SidebarInsetElement = forwardRef<HTMLDivElement, SidebarInsetProps>(
  function SidebarInsetElement({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={['m4x-sidebar__inset', className].filter(Boolean).join(' ')}
      />
    )
  },
)

export const SidebarRoot = forwardRef<HTMLDivElement, SidebarRootProps>(function SidebarRoot(
  {
    open,
    defaultOpen = true,
    onOpenChange,
    keyboardShortcut = 'b',
    contained = false,
    overlay = false,
    label: labelProp,
    className,
    style,
    children,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const label = labelProp ?? text.sidebar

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

  const direction = useDirection()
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
  const classes = ['m4x-sidebar-layout', className].filter(Boolean).join(' ')

  const sidebar = (
    <nav
      ref={sidebarRef}
      id={sidebarId}
      aria-label={label}
      data-state={mobileState || openState ? 'expanded' : 'collapsed'}
      data-collapsible={mobileState || openState ? 'none' : 'icon'}
      className="m4x-sidebar"
      onPointerOver={handlePointerOver}
      onPointerLeave={handlePointerLeave}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
    >
      <AnimatedHighlight className="m4x-sidebar__highlight" followTargetShape />
      {sidebarChildren}
    </nav>
  )

  return (
    <sidebarContext.Provider value={context}>
      <TooltipGroup>
        <div
          {...props}
          ref={ref}
          className={classes}
          data-contained={contained || undefined}
          data-overlay={overlay || undefined}
          data-state={openState ? 'expanded' : 'collapsed'}
          data-mobile={mobileState ? 'true' : undefined}
          style={{ ...style }}
        >
          {mobileState ? (
            <Sheet
              open={mobileOpen}
              onOpenChange={setMobileOpen}
              side={direction === 'rtl' ? 'right' : 'left'}
            >
              <Sheet.Content
                className="m4x-sidebar__mobile-sheet"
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
      </TooltipGroup>
    </sidebarContext.Provider>
  )
})
