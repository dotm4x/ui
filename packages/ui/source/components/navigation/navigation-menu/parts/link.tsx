import { NavigationMenu as BaseNavigationMenu } from '@base-ui/react/navigation-menu'
import { forwardRef } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { useNavigationMenuContext } from '../context.js'
import { withIcon } from '../helpers/with-icon.js'
import type { NavigationMenuLinkProps } from '../types.js'

import { StackedLink } from './stacked.js'

export const NavigationMenuLink = forwardRef<HTMLAnchorElement, NavigationMenuLinkProps>(
  function NavigationMenuLink(
    { active, closeOnClick, className, icon, description, children, ...props },
    ref,
  ) {
    const { layout } = useNavigationMenuContext()
    const label = withIcon(
      icon,
      description ? (
        <>
          <span className="m4x-navigation-menu__title">{children}</span>
          <span className="m4x-navigation-menu__description">{description}</span>
        </>
      ) : (
        children
      ),
    )

    if (layout === 'stacked') {
      return (
        <StackedLink
          {...props}
          ref={ref}
          active={active}
          closeOnClick={closeOnClick}
          className={className}
        >
          {label}
        </StackedLink>
      )
    }

    return (
      <BaseNavigationMenu.Link
        {...props}
        ref={ref}
        active={active}
        closeOnClick={closeOnClick}
        className={classNames('m4x-navigation-menu__link', className)}
      >
        {label}
      </BaseNavigationMenu.Link>
    )
  },
)
