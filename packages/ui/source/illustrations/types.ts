import type { ComponentPropsWithoutRef, ReactNode } from 'react'

/** A place on the drawing, in units: `[x, y]`, with `[0, 0]` at its top left corner. */
export type BlueprintPlace = readonly [x: number, y: number]

/** How a line is inked: `solid` is built, `ghost` is planned, `accent` is being worked on. */
export type BlueprintInk = 'solid' | 'ghost' | 'accent'

/** Props for {@link Blueprint}. */
export type BlueprintProps = Omit<ComponentPropsWithoutRef<'svg'>, 'width' | 'height'> & {
  /** Width of the drawing, in units. Dimensions may sit up to 1.5 units outside it. */
  width: number
  /** Height of the drawing, in units. */
  height: number
  /** A note in the bottom right corner, as the title block of a drawing. */
  title?: string | undefined
  /**
   * Whether to draw the unit grid.
   * @default true
   */
  grid?: boolean | undefined
}

/** Props for {@link Blueprint.Shape}. A circle is a square whose radius is half its side. */
export interface BlueprintShapeProps {
  x: number
  y: number
  width: number
  height: number
  /**
   * Radius of the corners, in units.
   * @default 0
   */
  radius?: number | undefined
  /**
   * How the outline is inked.
   * @default 'solid'
   */
  ink?: BlueprintInk | undefined
  /**
   * Whether to fill it with section lines.
   * @default false
   */
  hatched?: boolean | undefined
  /**
   * Whether to mark where its straight edges end.
   * @default false
   */
  points?: boolean | undefined
  /**
   * Whether to run construction lines along its edges, past the drawing.
   * @default false
   */
  guides?: boolean | undefined
}

/** Props for {@link Blueprint.Dimension}. */
export interface BlueprintDimensionProps {
  from: BlueprintPlace
  to: BlueprintPlace
  /** What to write instead of the measured length. */
  label?: string | undefined
  /**
   * How the line is inked.
   * @default 'solid'
   */
  ink?: BlueprintInk | undefined
}

/** Props for {@link Blueprint.Line}. */
export interface BlueprintLineProps {
  from: BlueprintPlace
  to: BlueprintPlace
  /**
   * How the line is inked.
   * @default 'solid'
   */
  ink?: BlueprintInk | undefined
}

/** Props for {@link Blueprint.Sector}: a slice of a circle, in degrees from twelve o'clock. */
export interface BlueprintSectorProps {
  x: number
  y: number
  radius: number
  from: number
  to: number
}

/** Props for {@link Blueprint.Cross}, the mark of a center. */
export interface BlueprintCrossProps {
  at: BlueprintPlace
}

/** Props for {@link Blueprint.Label}. */
export interface BlueprintLabelProps {
  at: BlueprintPlace
  children: ReactNode
  /**
   * `large` is for the one number a drawing is about.
   * @default 'small'
   */
  size?: 'small' | 'large' | undefined
}

/** Props for {@link Blueprint.Path}: straight lines through several places. */
export interface BlueprintPathProps {
  points: readonly BlueprintPlace[]
  /**
   * Whether the last place joins the first.
   * @default false
   */
  closed?: boolean | undefined
  /**
   * Whether to fill it with section lines.
   * @default false
   */
  hatched?: boolean | undefined
  /**
   * How the line is inked.
   * @default 'solid'
   */
  ink?: BlueprintInk | undefined
}

/** Props for {@link Blueprint.Layer}. */
export interface BlueprintLayerProps {
  children: ReactNode
  /**
   * Whether its parts are on the sheet.
   * @default true
   */
  shown?: boolean | undefined
  /**
   * Degrees its parts are turned, clockwise.
   * @default 0
   */
  rotate?: number | undefined
  /**
   * The place they turn about.
   * @default [0, 0]
   */
  about?: BlueprintPlace | undefined
  /**
   * How long after the rest it appears, in milliseconds.
   * @default 0
   */
  delay?: number | undefined
}

/** Props for {@link Illustration}. */
export type IllustrationProps = ComponentPropsWithoutRef<'div'>

/** Props for {@link Illustration.Media}. */
export type IllustrationMediaProps = ComponentPropsWithoutRef<'div'>

/** Props for {@link Illustration.Title}. */
export type IllustrationTitleProps = ComponentPropsWithoutRef<'h3'> & {
  /**
   * The heading it renders, by its place in the page.
   * @default 'h3'
   */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | undefined
}

/** Props for {@link Illustration.Description}. */
export type IllustrationDescriptionProps = ComponentPropsWithoutRef<'p'>

/** Props for {@link Illustration.Actions}. */
export type IllustrationActionsProps = ComponentPropsWithoutRef<'div'>

/** Props for the ready-made drawings. */
export type DrawingProps = Omit<
  ComponentPropsWithoutRef<'svg'>,
  'width' | 'height' | 'children'
> & {
  /**
   * Whether the drawing moves. It stays still for people who ask for less motion.
   * @default true
   */
  animate?: boolean | undefined
}
