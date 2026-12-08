import type { ComponentPropsWithoutRef, ForwardRefExoticComponent, RefAttributes } from 'react'

/** Attributes of one shape on the 24-unit icon grid. */
export interface IconAttributes {
  [attribute: string]: string | number
}

/** One shape on the 24-unit icon grid, as an element tag and its attributes. */
export type IconNode = readonly (readonly [tag: string, attributes: IconAttributes])[]

/**
 * The kind of movement an icon makes. Directions nudge the icon along its arrow, a turn opens,
 * closes, or configures, a draw completes, a ring and a shake call attention, and a sweep shows
 * progress. Presence pops, containers lift, and tools tilt.
 */
export type IconMotion =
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

export type IconProps = Omit<ComponentPropsWithoutRef<'svg'>, 'children' | 'height' | 'width'> & {
  iconNode: IconNode
  /**
   * A generic movement, played when the control around the icon is hovered, focused, or pressed.
   * On a built-in icon it replaces the animation of its own.
   */
  motion?: IconMotion | undefined
  /** Plays the movement while `true`, and once when the icon appears with it set. */
  animate?: boolean | undefined
  /** Width and height of the icon in pixels, or any CSS length. Defaults to 24. */
  size?: number | string
}

export interface CreateIconOptions {
  name: string
  iconNode: IconNode
  /** The generic movement of the icon. Without one it stays still. */
  motion?: IconMotion | undefined
}

/** An icon component that also exposes the shapes it draws. */
export type IconComponent = ForwardRefExoticComponent<
  Omit<IconProps, 'iconNode'> & RefAttributes<SVGSVGElement>
> & {
  iconNode: IconNode
}

/** What one shape of an icon does while the icon plays its own animation. */
export interface IconTrack {
  /** The values each property goes through. The last one leaves the icon as drawn. */
  keyframes: {
    transform?: string[]
    opacity?: number[]
    /** How much of the stroke is drawn, from 0 to 1. */
    pathLength?: number[]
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
export type IconAnimation = readonly IconTrack[]

/**
 * An icon drawn as three strokes of five points, each stroke as `[x1, y1, … x5, y5]`. Two icons
 * with this form can turn into each other. A stroke an icon does not need hides on one it draws.
 */
export type IconMorph = readonly (readonly number[])[]

/** Something that can play, such as one icon on the page. */
export interface IconPlayer {
  /** Plays from the start. It resolves when the animation ends. */
  play: () => Promise<void>
  /** Ends the animation and leaves the icon as drawn. */
  stop: () => void
}

/** Plays and stops the icons these controls are given to. */
export interface IconControls extends IconPlayer {
  /** Adds an icon, and returns the way to take it out. Icons call this themselves. */
  connect: (player: IconPlayer) => () => void
}

export type AnimatedIconProps = Omit<IconProps, 'iconNode'> & {
  /** Plays the icon from code. Create them with `useIconAnimation`. */
  controls?: IconControls | undefined
}

/** What makes one icon move: its animation, and the form it morphs with. */
export interface IconOwnMotion {
  animation: IconAnimation
  /** The form the icon turns into other icons with. */
  morph?: IconMorph | undefined
  /** Repeats the animation while `animate` is `true`, as a loader does. */
  loop?: boolean | undefined
}

export interface CreateAnimatedIconOptions extends IconOwnMotion {
  name: string
  iconNode: IconNode
}

/** An icon with its own animation, which plays when its control is pressed, and from code. */
export type AnimatedIconComponent = ForwardRefExoticComponent<
  AnimatedIconProps & RefAttributes<SVGSVGElement>
> &
  IconOwnMotion & {
    iconNode: IconNode
  }

export type MorphIconProps = Omit<IconProps, 'iconNode' | 'motion'> & {
  /** The icon to show. Changing it turns the previous icon into this one. */
  icon: IconComponent & Partial<IconOwnMotion>
}

/** Descriptive metadata for one icon, derived from its `icon.json`. */
export interface IconMetadata {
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
