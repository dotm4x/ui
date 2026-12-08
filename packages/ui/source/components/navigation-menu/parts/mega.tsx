import { forwardRef } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import type {
  NavigationMenuAsideProps,
  NavigationMenuColumnsProps,
  NavigationMenuFeaturedProps,
  NavigationMenuFooterProps,
} from '../types.js'

import { NavigationMenuLink } from './link.js'

export const NavigationMenuColumns = forwardRef<HTMLDivElement, NavigationMenuColumnsProps>(
  function NavigationMenuColumns({ className, ...props }, ref) {
    return (
      <div {...props} ref={ref} className={classNames('m4x-navigation-menu__columns', className)} />
    )
  },
)

export const NavigationMenuAside = forwardRef<HTMLDivElement, NavigationMenuAsideProps>(
  function NavigationMenuAside({ className, ...props }, ref) {
    return (
      <div {...props} ref={ref} className={classNames('m4x-navigation-menu__aside', className)} />
    )
  },
)

export const NavigationMenuFooter = forwardRef<HTMLDivElement, NavigationMenuFooterProps>(
  function NavigationMenuFooter({ className, ...props }, ref) {
    return (
      <div {...props} ref={ref} className={classNames('m4x-navigation-menu__footer', className)} />
    )
  },
)

export const NavigationMenuFeatured = forwardRef<HTMLAnchorElement, NavigationMenuFeaturedProps>(
  function NavigationMenuFeatured(
    { media, description, action, className, children, ...props },
    ref,
  ) {
    return (
      <NavigationMenuLink
        {...props}
        ref={ref}
        className={classNames('m4x-navigation-menu__featured', className)}
      >
        {media && <span className="m4x-navigation-menu__media">{media}</span>}
        <span className="m4x-navigation-menu__title">{children}</span>
        {description && <span className="m4x-navigation-menu__description">{description}</span>}
        {action && <span className="m4x-navigation-menu__action">{action}</span>}
      </NavigationMenuLink>
    )
  },
)
