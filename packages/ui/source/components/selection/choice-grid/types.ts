import type { ButtonHTMLAttributes, HTMLAttributes, ReactElement } from 'react'

/** Props of `ChoiceGrid`. Give it a name with `aria-label` or `aria-labelledby`. */
export type ChoiceGridProps = Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue'> & {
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
export type ChoiceGridItemProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> & {
  /** What choosing it reports. Needed unless the item is a link. */
  value?: string | undefined
  /** Makes the item a link to somewhere, with no chosen state. Name it with `aria-label`. */
  href?: string | undefined
  /**
   * Element to render as the card, such as a router's link. The item's children become its content.
   * Like `href`, it has no chosen state.
   */
  render?: ReactElement | undefined
}

/** Props of the parts inside an item. */
export type ChoiceGridPartProps = HTMLAttributes<HTMLSpanElement>
