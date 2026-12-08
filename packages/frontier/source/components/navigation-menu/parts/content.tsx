import { NavigationMenu as BaseNavigationMenu } from '@base-ui/react/navigation-menu'
import { forwardRef } from 'react'

import { ChevronDown } from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { mark } from '../../../internal/helpers/mark.js'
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

const links = '.frontier-navigation-menu__link'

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
          mark(event.currentTarget, event.target, links)
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          mark(event.currentTarget, null, links)
        }}
        onFocus={(event) => {
          onFocus?.(event)
          mark(event.currentTarget, event.target, links)
        }}
        onBlur={(event) => {
          onBlur?.(event)
          mark(event.currentTarget, event.relatedTarget, links)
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
