import type { HTMLAttributes } from 'react'

/** A destination shown by the pager. */
export interface PagerItem {
  /** Destination URL. */
  href: string
  /** Visible page title. */
  label: string
}

export type PagerProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  /** Previous destination. Omit it on the first page. */
  previous?: PagerItem | undefined
  /** Next destination. Omit it on the last page. */
  next?: PagerItem | undefined
  /**
   * Label for the previous direction. Defaults to `Previous`.
   * @default `'Previous'`
   */
  previousLabel?: string | undefined
  /**
   * Label for the next direction. Defaults to `Next`.
   * @default `'Next'`
   */
  nextLabel?: string | undefined
  /**
   * Accessible name of the navigation landmark. Defaults to `Pagination`.
   * @default `'Pagination'`
   */
  label?: string | undefined
}
