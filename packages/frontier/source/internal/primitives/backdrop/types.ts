/** What can be changed in every animated background. */
export interface BackdropOptions {
  /**
   * CSS colors to draw with, in place of the theme's, in order.
   * @default colors of the theme
   */
  colors?: readonly string[] | undefined
  /**
   * How fast it moves: `0.5` is half, `0` holds it still.
   * @default 1
   */
  speed?: number | undefined
  /**
   * Whether it answers the pointer.
   * @default true
   */
  interactive?: boolean | undefined
}

/** What a drawing layer is given: the background's options and the colors it uses by default. */
export type LayerOptions = BackdropOptions & {
  palette: readonly string[]
}
