import { NavigationMenu as BaseNavigationMenu } from '@base-ui/react/navigation-menu'
import { Children, forwardRef, isValidElement, useContext, useId } from 'react'

import { ChevronDown } from '../../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { mark } from '../../../internal/helpers/mark.js'
import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { navigationMenuGroupContext, useNavigationMenuContext } from '../context.js'
import { withIcon } from '../helpers/with-icon.js'
import type {
  NavigationMenuContentProps,
  NavigationMenuGroupLabelProps,
  NavigationMenuGroupProps,
  NavigationMenuTriggerProps,
} from '../types.js'

import { StackedContent, StackedTrigger } from './stacked.js'

export const NavigationMenuTrigger = forwardRef<HTMLButtonElement, NavigationMenuTriggerProps>(
  function NavigationMenuTrigger({ className, children, icon, ...props }, ref) {
    const { layout } = useNavigationMenuContext()
    const label = withIcon(icon, children)

    if (layout === 'stacked') {
      return (
        <StackedTrigger {...props} ref={ref} className={className}>
          {label}
        </StackedTrigger>
      )
    }

    return (
      <BaseNavigationMenu.Trigger
        {...props}
        ref={ref}
        className={classNames('m4x-navigation-menu__trigger', className)}
      >
        {label}
        <ChevronDown
          className="m4x-navigation-menu__trigger-icon"
          aria-hidden="true"
          focusable="false"
        />
      </BaseNavigationMenu.Trigger>
    )
  },
)

const links = '.m4x-navigation-menu__link'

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
        className={classNames('m4x-navigation-menu__content m4x-morph-content', className)}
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
        <AnimatedHighlight className="m4x-navigation-menu__highlight" />
        {children}
      </BaseNavigationMenu.Content>
    )
  },
)

export const NavigationMenuGroupLabel = forwardRef<HTMLDivElement, NavigationMenuGroupLabelProps>(
  function NavigationMenuGroupLabel({ className, ...props }, ref) {
    const id = useContext(navigationMenuGroupContext)

    return (
      <div
        id={id}
        {...props}
        ref={ref}
        className={classNames('m4x-navigation-menu__group-label', className)}
      />
    )
  },
)

export const NavigationMenuGroup = forwardRef<HTMLDivElement, NavigationMenuGroupProps>(
  function NavigationMenuGroup({ className, children, ...props }, ref) {
    const labelId = useId()
    const labelled = Children.toArray(children).some(
      (child) => isValidElement(child) && child.type === NavigationMenuGroupLabel,
    )

    return (
      <navigationMenuGroupContext.Provider value={labelId}>
        <div
          aria-labelledby={labelled ? labelId : undefined}
          {...props}
          ref={ref}
          role="group"
          className={classNames('m4x-navigation-menu__group', className)}
        >
          {children}
        </div>
      </navigationMenuGroupContext.Provider>
    )
  },
)
