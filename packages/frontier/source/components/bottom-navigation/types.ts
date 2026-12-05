import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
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
  /**
   * Defaults to `below`.
   * @default `'below'`
   */
  labels?: TBottomNavigationLabels | undefined
  /**
   * Defaults to `none`.
   * @default `'none'`
   */
  scrollBehavior?: TBottomNavigationScrollBehavior | undefined
  /** Whether the search field is open, when the application holds it. */
  searchOpen?: boolean | undefined
  /** Called when the search field opens or closes. */
  onSearchOpenChange?: ((open: boolean) => void) | undefined
  /**
   * The box whose scroll the bar follows. Defaults to the window.
   * @default The window
   */
  scrollContainer?: RefObject<HTMLElement | null> | undefined
  /**
   * `fixed` floats over the window, `absolute` over its positioned parent. Defaults to `fixed`.
   * @default `'fixed'`
   */
  placement?: 'absolute' | 'fixed' | 'static' | undefined
}

/** Props of `BottomNavigation.Item`. With `href` it is a link. */
export type TBottomNavigationItemProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement> & AnchorHTMLAttributes<HTMLAnchorElement>,
  'value'
> & {
  /**
   * What choosing it reports.
   */
  value: string
  /**
   * Picture of the destination.
   */
  icon: ReactNode
  /** The label. It names the item even while it is not shown. */
  children: ReactNode
  /** A count or short word on the icon. `0` and an empty word show nothing. */
  badge?: number | string | undefined
  /** What a screen reader says for the badge, such as `3 unread`. Defaults to the badge. */
  badgeLabel?: string | undefined
}

/** Props of `BottomNavigation.Panel`. */
export type TBottomNavigationPanelProps = HTMLAttributes<HTMLDivElement>

/** Props of `BottomNavigation.Search`, in addition to native `input` ones. Name it with `aria-label`. */
export type TBottomNavigationSearchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  /** Called with the words when the search is sent. */
  onSearch?: ((query: string) => void) | undefined
  /**
   * Names the button that closes the field. Defaults to `Close search`.
   * @default `'Close search'`
   */
  closeLabel?: string | undefined
}

/** Props of `BottomNavigation.Accessory`. Name it with `aria-label`. */
export type TBottomNavigationAccessoryProps = ButtonHTMLAttributes<HTMLButtonElement>
