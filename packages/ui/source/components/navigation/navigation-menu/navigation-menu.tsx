import {
  NavigationMenuContent,
  NavigationMenuGroup,
  NavigationMenuGroupLabel,
  NavigationMenuTrigger,
} from './parts/content.js'
import { NavigationMenuLink } from './parts/link.js'
import { NavigationMenuItem, NavigationMenuList } from './parts/list.js'
import {
  NavigationMenuAside,
  NavigationMenuColumns,
  NavigationMenuFeatured,
  NavigationMenuFooter,
} from './parts/mega.js'
import { NavigationMenuRoot } from './parts/root.js'
import type { NavigationMenuProps } from './types.js'

import '../../internal/styles/floating-surface.css'
import '../../internal/styles/morph.css'
import './navigation-menu.css'

export type {
  NavigationMenuAsideProps,
  NavigationMenuColumnsProps,
  NavigationMenuContentProps,
  NavigationMenuFeaturedProps,
  NavigationMenuFooterProps,
  NavigationMenuGroupLabelProps,
  NavigationMenuGroupProps,
  NavigationMenuItemProps,
  NavigationMenuLayout,
  NavigationMenuLinkProps,
  NavigationMenuListProps,
  NavigationMenuProps,
  NavigationMenuTriggerProps,
} from './types.js'

export interface NavigationMenuComponent extends React.ForwardRefExoticComponent<
  NavigationMenuProps & React.RefAttributes<HTMLElement>
> {
  /** Renders the list container for navigation items. */
  List: typeof NavigationMenuList
  /** Renders an individual navigation menu item. */
  Item: typeof NavigationMenuItem
  /** Renders the trigger button for a dropdown panel. */
  Trigger: typeof NavigationMenuTrigger
  /** Renders the dropdown content panel. */
  Content: typeof NavigationMenuContent
  /** Groups related navigation items. */
  Group: typeof NavigationMenuGroup
  /** Renders a navigation link. */
  Link: typeof NavigationMenuLink
  /** The heading of a group, which also names it for assistive technologies. */
  GroupLabel: typeof NavigationMenuGroupLabel
  /** Sets the groups of a panel side by side. */
  Columns: typeof NavigationMenuColumns
  /** A tinted column beside them, for what comes second. */
  Aside: typeof NavigationMenuAside
  /** The strip under the columns, such as a link to everything. */
  Footer: typeof NavigationMenuFooter
  /** A link drawn as a card, with a picture, a title, and what it does. */
  Featured: typeof NavigationMenuFeatured
}

/**
 * Accessible site navigation built on Base UI. Compose `NavigationMenu.List`
 * and `NavigationMenu.Item`, then use `NavigationMenu.Link` for direct
 * navigation or `NavigationMenu.Trigger` with `NavigationMenu.Content` for a
 * dropdown panel. The root renders the shared panel popup, so consumers only
 * supply item content.
 */
export const NavigationMenu: NavigationMenuComponent = Object.assign(NavigationMenuRoot, {
  List: NavigationMenuList,
  Item: NavigationMenuItem,
  Trigger: NavigationMenuTrigger,
  Content: NavigationMenuContent,
  Group: NavigationMenuGroup,
  Link: NavigationMenuLink,
  GroupLabel: NavigationMenuGroupLabel,
  Columns: NavigationMenuColumns,
  Aside: NavigationMenuAside,
  Footer: NavigationMenuFooter,
  Featured: NavigationMenuFeatured,
})
