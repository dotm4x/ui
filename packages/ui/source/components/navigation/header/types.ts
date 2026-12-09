import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'

import type { NavigationMenuProps } from '../navigation-menu/index.js'

/** Positioning behavior of the header. */
export type HeaderMode = 'normal' | 'fixed' | 'dynamic' | 'floating'

/** What the header is painted with. */
export type HeaderSurface = 'solid' | 'glass' | 'transparent'

/** Blur behind a `glass` header or any surface, from the blur tokens. */
export type HeaderBlur = 'none' | 'subtle' | 'medium' | 'strong' | 'intense'

/** Shadow under the header, from the shadow tokens. */
export type HeaderElevation = 'none' | 'small' | 'medium' | 'large'

/** Corner radius of the header, from the radius tokens. */
export type HeaderRadius = 'none' | 'small' | 'medium' | 'large' | 'extra-large' | 'full'

/** Props for {@link Header}, in addition to native `header` attributes. */
export type HeaderProps = HTMLAttributes<HTMLElement> & {
  /**
   * `normal` stays in the document flow. `fixed` stays at the top of its
   * scroll container. `dynamic` stays pinned to the top, gains a surface after
   * scrolling, hides on scroll down, and reappears on scroll up. `floating`
   * is a centered pill that stays at the top, with the header's own surface
   * and corners.
   * @default 'normal'
   */
  mode?: HeaderMode | undefined
  /**
   * Paint of the header. `solid` is opaque, `glass` is translucent with blur, and
   * `transparent` has none. Overrides the surface a `dynamic` header takes on scroll.
   * @default 'solid'
   */
  surface?: HeaderSurface | undefined
  /**
   * Blur behind the header. `glass` blurs by default, at the `medium` token.
   * @default 'none' for `solid` and `transparent`, `medium` for `glass`
   */
  blur?: HeaderBlur | undefined
  /**
   * Shadow under the header. `floating` casts a `medium` shadow by default.
   * @default 'none'
   */
  elevation?: HeaderElevation | undefined
  /**
   * Corner radius. `floating` rounds at `large` by default.
   * @default 'none'
   */
  radius?: HeaderRadius | undefined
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
