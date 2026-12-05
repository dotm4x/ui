import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'

import type { NavigationMenuProps } from '../navigation-menu/index.js'

/** Positioning behavior of the header. */
export type HeaderMode = 'normal' | 'fixed' | 'dynamic'

/** Props for {@link Header}, in addition to native `header` attributes. */
export type HeaderProps = HTMLAttributes<HTMLElement> & {
  /**
   * `normal` stays in the document flow. `fixed` stays at the top of its
   * scroll container. `dynamic` stays pinned to the top, gains a surface after
   * scrolling, hides on scroll down, and reappears on scroll up.
   * @default 'normal'
   */
  mode?: HeaderMode | undefined
  /** Logo, navigation, actions, or any other header content. */
  children?: ReactNode | undefined
}

/**
 * Props for `Header.NavigationMenu`, in addition to the navigation menu props
 * that apply to both layouts.
 */
export type HeaderNavigationMenuProps = Omit<NavigationMenuProps, 'layout'> & {
  /** Accessible name of the navigation landmark. */
  label?: string | undefined
  /**
   * Accessible name of the button that opens the compact panel. Defaults to `Menu`.
   * @default `'Menu'`
   */
  toggleLabel?: string | undefined
  /**
   * Forces the compact panel on or off. When omitted, the navigation becomes
   * compact at 48rem and below.
   */
  compact?: boolean | undefined
}

/** Native `button` attributes accepted by the compact menu button. */
export type ButtonHTMLProps = ButtonHTMLAttributes<HTMLButtonElement>

/** Visual state of a `dynamic` header. */
export type DynamicHeaderState = 'attached' | 'scrolled' | 'hidden'

export interface ScrollTracker {
  lastY: number
  direction: -1 | 0 | 1
  distance: number
}
