/** Inline style entries for CSS custom properties, which React's CSSProperties type omits. */
export interface CssCustomProperties {
  [property: `--${string}`]: string
}
