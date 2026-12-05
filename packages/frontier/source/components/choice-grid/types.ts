import type { ButtonHTMLAttributes, HTMLAttributes } from 'react'

/** Props of `ChoiceGrid`. Give it a name with `aria-label` or `aria-labelledby`. */
export type TChoiceGridProps = Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue'> & {
  /** The chosen item, when the application holds it. */
  value?: string | undefined
  /** The item chosen at first. */
  defaultValue?: string | undefined
  /** Called when an item is pressed, also if it was already chosen. */
  onValueChange?: ((value: string) => void) | undefined
  /**
   * Columns are added while each stays at least this wide. Defaults to `11rem`.
   * @default `'11rem'`
   */
  minItemWidth?: string | undefined
}

/** Props of `ChoiceGrid.Item`. */
export type TChoiceGridItemProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> & {
  /** What choosing it reports. Needed unless the item is a link. */
  value?: string | undefined
  /** Makes the item a link to somewhere, with no chosen state. Name it with `aria-label`. */
  href?: string | undefined
  /**
   * Makes the only child the card itself, such as a router's link. Like `href`, it has no chosen
   * state.
   */
  asChild?: boolean | undefined
}

/** Props of the parts inside an item. */
export type TChoiceGridPartProps = HTMLAttributes<HTMLSpanElement>
