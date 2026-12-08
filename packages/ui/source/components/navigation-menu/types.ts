import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'

/**
 * How the navigation lays out its items. `inline` shows a row of items with
 * floating dropdown panels. `stacked` shows a column where each trigger opens
 * its content in place.
 */
export type NavigationMenuLayout = 'inline' | 'stacked'

/** Props for the {@link NavigationMenu} root, rendered as a `<nav>` landmark. */
export type NavigationMenuProps = Omit<HTMLAttributes<HTMLElement>, 'defaultValue'> & {
  /** Identifier of the open item when controlled. `null` closes every item. */
  value?: string | null | undefined
  /**
   * Initially open item when uncontrolled. Defaults to `null`.
   * @default `null`
   */
  defaultValue?: string | null | undefined
  /** Called with the identifier of the item that opened or closed. */
  onValueChange?: ((value: string | null) => void) | undefined
  /**
   * Layout of the navigation. Defaults to `inline`. The `stacked` layout
   * ignores `delay` and `closeDelay` because nothing opens on hover.
   * @default `'inline'`
   */
  layout?: NavigationMenuLayout | undefined
  /**
   * Tells a `stacked` navigation whether its container is showing it, so the
   * items can enter one after another when it becomes `true`. Leave it
   * undefined when nothing hides the navigation.
   */
  revealed?: boolean | undefined
  /**
   * Milliseconds before an item opens on hover. Defaults to `50`.
   * @default `50`
   */
  delay?: number | undefined
  /**
   * Milliseconds before a hovered item closes. Defaults to `50`.
   * @default `50`
   */
  closeDelay?: number | undefined
  /** Navigation list, items, and links. */
  children?: ReactNode | undefined
}

/** Props for `NavigationMenu.List`, a `<ul>` of items. */
export type NavigationMenuListProps = HTMLAttributes<HTMLUListElement>

/** Props for `NavigationMenu.Item`, a `<li>` that holds a trigger or a link. */
export type NavigationMenuItemProps = HTMLAttributes<HTMLLIElement> & {
  /**
   * Identifier used by `value` and `defaultValue`. Generated when omitted.
   * @default generated
   */
  value?: string | undefined
}

/** Props for `NavigationMenu.Trigger`, a button that opens its item's content. */
export type NavigationMenuTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Decorative icon shown before the label. */
  icon?: ReactNode | undefined
}

/** Props for `NavigationMenu.Content`, the panel shown when its item is open. */
export type NavigationMenuContentProps = HTMLAttributes<HTMLDivElement>

/**
 * Props for `NavigationMenu.Group`, a column or section of links inside a
 * panel.
 */
export type NavigationMenuGroupProps = HTMLAttributes<HTMLDivElement>

/** Props for `NavigationMenu.GroupLabel`, the heading that names its group. */
export type NavigationMenuGroupLabelProps = HTMLAttributes<HTMLDivElement>

/** Props for `NavigationMenu.Columns`, which sets the groups of a panel side by side. */
export type NavigationMenuColumnsProps = HTMLAttributes<HTMLDivElement>

/** Props for `NavigationMenu.Aside`, a tinted column for what comes second. */
export type NavigationMenuAsideProps = HTMLAttributes<HTMLDivElement>

/** Props for `NavigationMenu.Footer`, the strip under the columns. */
export type NavigationMenuFooterProps = HTMLAttributes<HTMLDivElement>

/** Props for `NavigationMenu.Featured`, a link drawn as a card. Its children are the title. */
export type NavigationMenuFeaturedProps = Omit<NavigationMenuLinkProps, 'media'> & {
  /** Picture or drawing at the top of the card. */
  media?: ReactNode | undefined
  /** Words under the title, such as "Register now", that say what the card does. */
  action?: ReactNode | undefined
}

/** Props for `NavigationMenu.Link`, a native anchor for navigation. */
export type NavigationMenuLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Decorative icon shown beside the label, which may hold a title and a description. */
  icon?: ReactNode | undefined
  /** A line under the label that says what is there. */
  description?: ReactNode | undefined
  /**
   * Marks the link as the current page. Defaults to `false`.
   * @default `false`
   */
  active?: boolean | undefined
  /**
   * Closes any open dropdown when the link is activated. Defaults to `false`.
   * @default `false`
   */
  closeOnClick?: boolean | undefined
}
