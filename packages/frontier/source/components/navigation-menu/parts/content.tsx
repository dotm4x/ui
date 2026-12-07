import { NavigationMenu as BaseNavigationMenu } from '@base-ui/react/navigation-menu'
import { forwardRef } from 'react'

import { ChevronDown } from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { useNavigationMenuContext } from '../context.js'
import type {
  NavigationMenuContentProps,
  NavigationMenuGroupProps,
  NavigationMenuTriggerProps,
} from '../types.js'

import { StackedContent, StackedTrigger } from './stacked.js'

export const NavigationMenuTrigger = forwardRef<HTMLButtonElement, NavigationMenuTriggerProps>(
  function NavigationMenuTrigger({ className, children, ...props }, ref) {
    const { layout } = useNavigationMenuContext()

    if (layout === 'stacked') {
      return (
        <StackedTrigger {...props} ref={ref} className={className}>
          {children}
        </StackedTrigger>
      )
    }

    return (
      <BaseNavigationMenu.Trigger
        {...props}
        ref={ref}
        className={classNames('frontier-navigation-menu__trigger', className)}
      >
        {children}
        <ChevronDown
          className="frontier-navigation-menu__trigger-icon"
          aria-hidden="true"
          focusable="false"
        />
      </BaseNavigationMenu.Trigger>
    )
  },
)

/** Marks the link under the pointer or with the focus, for the highlight to travel to. */
function mark(content: HTMLElement, target: EventTarget | null): void {
  const link = target instanceof Element ? target.closest('.frontier-navigation-menu__link') : null

  for (const item of content.querySelectorAll('.frontier-navigation-menu__link')) {
    item.toggleAttribute('data-highlighted', item === link)
  }
}

export const NavigationMenuContent = forwardRef<HTMLDivElement, NavigationMenuContentProps>(
  function NavigationMenuContent(
    { className, children, onPointerOver, onPointerLeave, onFocus, onBlur, ...props },
    ref,
  ) {
    const { layout } = useNavigationMenuContext()

    if (layout === 'stacked') {
      return (
        <StackedContent
          {...props}
          {...{ onPointerOver, onPointerLeave, onFocus, onBlur }}
          ref={ref}
          className={className}
        >
          {children}
        </StackedContent>
      )
    }

    return (
      <BaseNavigationMenu.Content
        {...props}
        ref={ref}
        className={classNames(
          'frontier-navigation-menu__content frontier-morph-content',
          className,
        )}
        onPointerOver={(event) => {
          onPointerOver?.(event)
          mark(event.currentTarget, event.target)
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          mark(event.currentTarget, null)
        }}
        onFocus={(event) => {
          onFocus?.(event)
          mark(event.currentTarget, event.target)
        }}
        onBlur={(event) => {
          onBlur?.(event)
          mark(event.currentTarget, event.relatedTarget)
        }}
      >
        <AnimatedHighlight className="frontier-navigation-menu__highlight" />
        {children}
      </BaseNavigationMenu.Content>
    )
  },
)

export const NavigationMenuGroup = forwardRef<HTMLDivElement, NavigationMenuGroupProps>(
  function NavigationMenuGroup({ className, children, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        role="group"
        className={classNames('frontier-navigation-menu__group', className)}
      >
        {children}
      </div>
    )
  },
)
