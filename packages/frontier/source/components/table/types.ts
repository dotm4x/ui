import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react'

/** Horizontal alignment of a table cell. */
export type TableAlign = 'start' | 'center' | 'end'

/** Sort state exposed to assistive technology through `aria-sort`. */
export type TableSort = 'ascending' | 'descending' | 'none'

export type TableProps = HTMLAttributes<HTMLTableElement> & {
  /** Additional class for the horizontal scroll container. */
  containerClassName?: string | undefined
}

export type TableCaptionProps = HTMLAttributes<HTMLTableCaptionElement>
export type TableHeaderProps = HTMLAttributes<HTMLTableSectionElement>
export type TableBodyProps = HTMLAttributes<HTMLTableSectionElement>
export type TableFooterProps = HTMLAttributes<HTMLTableSectionElement>

export type TableRowProps = HTMLAttributes<HTMLTableRowElement> & {
  /**
   * Marks the row as selected.
   * @default `false`
   */
  selected?: boolean | undefined
}

export type TableHeadProps = Omit<ThHTMLAttributes<HTMLTableCellElement>, 'align'> & {
  /**
   * Horizontal alignment. Defaults to `start`.
   * @default `'start'`
   */
  align?: TableAlign | undefined
  /** Current sort direction. Sets `aria-sort` on the header cell. */
  sort?: TableSort | undefined
}

export type TableCellProps = Omit<TdHTMLAttributes<HTMLTableCellElement>, 'align'> & {
  /**
   * Horizontal alignment. Defaults to `start`.
   * @default `'start'`
   */
  align?: TableAlign | undefined
}
