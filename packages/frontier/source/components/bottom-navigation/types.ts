import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  ReactNode,
  RefObject,
} from 'react'

/** Where the label of an item goes. `beside` shows only the one of the current item. */
export type TBottomNavigationLabels = 'below' | 'beside' | 'none'

/** What the bar does while the page scrolls down. */
export type TBottomNavigationScrollBehavior = 'hide' | 'minimize' | 'none'

/** Props of `BottomNavigation`. Name it with `aria-label`. */
export type TBottomNavigationProps = Omit<HTMLAttributes<HTMLElement>, 'defaultValue'> & {
  /** The current item, when the application holds it. */
  value?: string | undefined
  /** The current item at first. */
  defaultValue?: string | undefined
  /** Called when an item is pressed. */
  onValueChange?: ((value: string) => void) | undefined
  /** Defaults to `below`. */
  labels?: TBottomNavigationLabels | undefined
  /** Defaults to `none`. */
  scrollBehavior?: TBottomNavigationScrollBehavior | undefined
  /** The box whose scroll the bar follows. Defaults to the window. */
  scrollContainer?: RefObject<HTMLElement | null> | undefined
  /** `fixed` floats over the window, `absolute` over its positioned parent. Defaults to `fixed`. */
  placement?: 'absolute' | 'fixed' | 'static' | undefined
}

/** Props of `BottomNavigation.Item`. With `href` it is a link. */
export type TBottomNavigationItemProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement> & AnchorHTMLAttributes<HTMLAnchorElement>,
  'value'
> & {
  value: string
  icon: ReactNode
  /** The label. It names the item even while it is not shown. */
  children: ReactNode
}

/** Props of `BottomNavigation.Accessory`. Name it with `aria-label`. */
export type TBottomNavigationAccessoryProps = ButtonHTMLAttributes<HTMLButtonElement>
