import type { ComponentPropsWithoutRef, ForwardRefExoticComponent, RefAttributes } from 'react'

/** Attributes of one shape on the 24-unit icon grid. */
export interface TIconAttributes {
  [attribute: string]: string | number
}

/** One shape on the 24-unit icon grid, as an element tag and its attributes. */
export type TIconNode = readonly (readonly [tag: string, attributes: TIconAttributes])[]

/**
 * The kind of movement an icon makes. Directions nudge the icon along its arrow, a turn opens,
 * closes, or configures, a draw completes, a ring and a shake call attention, and a sweep shows
 * progress. Presence pops, containers lift, and tools tilt.
 */
export type TIconMotion =
  | 'nudge-up'
  | 'nudge-right'
  | 'nudge-down'
  | 'nudge-left'
  | 'turn'
  | 'draw'
  | 'ring'
  | 'shake'
  | 'sweep'
  | 'pop'
  | 'lift'
  | 'tilt'

export type TIconProps = Omit<ComponentPropsWithoutRef<'svg'>, 'children' | 'height' | 'width'> & {
  iconNode: TIconNode
  /**
   * A generic movement, played when the control around the icon is hovered, focused, or pressed.
   * On a built-in icon it replaces the animation of its own.
   */
  motion?: TIconMotion | undefined
  /** Plays the movement while `true`, and once when the icon appears with it set. */
  animate?: boolean | undefined
  /** Width and height of the icon in pixels, or any CSS length. Defaults to 24. */
  size?: number | string
}

export interface TCreateIconOptions {
  name: string
  iconNode: TIconNode
  /** The generic movement of the icon. Without one it stays still. */
  motion?: TIconMotion | undefined
}

/** An icon component that also exposes the shapes it draws. */
export type TIconComponent = ForwardRefExoticComponent<
  Omit<TIconProps, 'iconNode'> & RefAttributes<SVGSVGElement>
> & {
  iconNode: TIconNode
}

/** What one shape of an icon does while the icon plays its own animation. */
export interface TIconTrack {
  /** The values each property goes through. The last one leaves the icon as drawn. */
  keyframes: {
    transform?: string[]
    opacity?: number[]
  }
  /** Which shapes move, by their order in the drawing. All of them by default. */
  parts?: number[]
  /** The point on the 24-unit grid the shapes turn and scale around. Defaults to the center. */
  origin?: string
  /** When the track starts, as a share of the whole animation. Defaults to `0`. */
  delay?: number
  /** How long the track lasts, as a share of the whole animation. Defaults to `1`. */
  duration?: number
  /** Defaults to `easeInOut`. */
  ease?: 'easeInOut' | 'linear'
}

/** The animation of one icon, as the tracks that play together. */
export type TIconAnimation = readonly TIconTrack[]

/**
 * An icon drawn as three strokes of five points, each stroke as `[x1, y1, … x5, y5]`. Two icons
 * with this form can turn into each other. A stroke an icon does not need hides on one it draws.
 */
export type TIconMorph = readonly (readonly number[])[]

/** Something that can play, such as one icon on the page. */
export interface TIconPlayer {
  /** Plays from the start. It resolves when the animation ends. */
  play: () => Promise<void>
  /** Ends the animation and leaves the icon as drawn. */
  stop: () => void
}

/** Plays and stops the icons these controls are given to. */
export interface TIconControls extends TIconPlayer {
  /** Adds an icon, and returns the way to take it out. Icons call this themselves. */
  connect: (player: TIconPlayer) => () => void
}

export type TAnimatedIconProps = Omit<TIconProps, 'iconNode'> & {
  /** Plays the icon from code. Create them with `useIconAnimation`. */
  controls?: TIconControls | undefined
}

/** What makes one icon move: its animation, and the form it morphs with. */
export interface TIconOwnMotion {
  animation: TIconAnimation
  /** The form the icon turns into other icons with. */
  morph?: TIconMorph | undefined
  /** Repeats the animation while `animate` is `true`, as a loader does. */
  loop?: boolean | undefined
}

export interface TCreateAnimatedIconOptions extends TIconOwnMotion {
  name: string
  iconNode: TIconNode
}

/** An icon with its own animation, which plays on hover and from code. */
export type TAnimatedIconComponent = ForwardRefExoticComponent<
  TAnimatedIconProps & RefAttributes<SVGSVGElement>
> &
  TIconOwnMotion & {
    iconNode: TIconNode
  }

export type TMorphIconProps = Omit<TIconProps, 'iconNode' | 'motion'> & {
  /** The icon to show. Changing it turns the previous icon into this one. */
  icon: TIconComponent & Partial<TIconOwnMotion>
}

/** Descriptive metadata for one icon, derived from its `icon.json`. */
export interface TIconMetadata {
  /** Kebab-case name of the source directory. */
  name: string
  /** PascalCase component exported from the package. */
  component: string
  /** Human-readable description of the icon. */
  description: string
  /** Search terms for the icon. */
  keywords: string[]
  /** Groups the icon belongs to, such as `ui` or `status`. */
  categories: string[]
  /** Free-form tags. */
  tags: string[]
  /** Alternative names the icon may be known by. */
  aliases: string[]
  /** Intended contexts for using the icon. */
  useCases: string[]
  /** People who contributed the icon. */
  contributors: string[]
}
