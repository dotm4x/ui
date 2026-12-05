import type { Column, ColumnDef, ReactTable, RowData } from '@tanstack/react-table'
import type { ReactNode } from 'react'

import type { TDataTableFeatures } from './features.js'

export interface TDataTableColumnHeaderProps<TData extends RowData, TValue = unknown> {
  /** Column whose sorting state is controlled by the header. */
  column: Column<TDataTableFeatures, TData, TValue>
  /** Visible header label. */
  title: string
}

export interface TDataTableViewOptionsProps<TData extends RowData> {
  /** Table instance created by {@link DataTable}. */
  table: ReactTable<TDataTableFeatures, TData>
  /**
   * Trigger label. Defaults to `View`.
   * @default `'View'`
   */
  label?: string | undefined
  /** Additional class for the trigger button. */
  className?: string | undefined
}

export interface TDataTablePaginationProps<TData extends RowData> {
  /** Table instance created by {@link DataTable}. */
  table: ReactTable<TDataTableFeatures, TData>
  /**
   * Available page sizes. Defaults to 10, 20, 25, 30, 40, and 50.
   * @default 10, 20, 25, 30, 40, 50
   */
  pageSizeOptions?: number[] | undefined
  /**
   * Shows how many rows are selected. Defaults to `true`.
   * @default `true`
   */
  showSelectionCount?: boolean | undefined
  /**
   * Label of the page size control. Defaults to `Rows per page`.
   * @default `'Rows per page'`
   */
  pageSizeLabel?: string | undefined
  /**
   * Text for the current page, counted from 1.
   * @default `Page 1 of 5`
   */
  getPageLabel?: ((page: number, pageCount: number) => string) | undefined
  /**
   * Text for the selected rows.
   * @default `0 of 12 row(s) selected.`
   */
  getSelectionLabel?: ((selected: number, total: number) => string) | undefined
}

export interface TDataTableProps<TData extends RowData> extends Pick<
  TDataTablePaginationProps<TData>,
  'getPageLabel' | 'getSelectionLabel' | 'pageSizeLabel'
> {
  /** Column definitions from TanStack Table. */
  columns: ColumnDef<TDataTableFeatures, TData>[]
  /** Rows rendered by the table. */
  data: TData[]
  /** Column used by the default filter input. Omit to hide the input. */
  filterColumn?: string | undefined
  /**
   * Placeholder and accessible name of the filter input.
   * @default `'Filter…'`
   */
  filterPlaceholder?: string | undefined
  /**
   * Adds a checkbox column and enables row selection. Defaults to `false`.
   * @default `false`
   */
  enableRowSelection?: boolean | undefined
  /**
   * Shows the column visibility menu. Defaults to `true`.
   * @default `true`
   */
  enableColumnVisibility?: boolean | undefined
  /**
   * Shows the pagination controls. Defaults to `true`.
   * @default `true`
   */
  enablePagination?: boolean | undefined
  /**
   * Initial page size. Defaults to `10`.
   * @default `10`
   */
  pageSize?: number | undefined
  /**
   * Page sizes offered by the pagination control.
   * @default 10, 20, 25, 30, 40, 50
   */
  pageSizeOptions?: number[] | undefined
  /** Replaces the default empty state. */
  emptyState?: ReactNode | undefined
  /**
   * Title of the default empty state. Defaults to `No results`.
   * @default `'No results'`
   */
  noResultsLabel?: string | undefined
  /**
   * Text under that title. Defaults to `No rows match the current filters.`
   * @default `'No rows match the current filters.'`
   */
  noResultsDescription?: string | undefined
  /** Replaces the default toolbar. */
  toolbar?: ((table: ReactTable<TDataTableFeatures, TData>) => ReactNode) | undefined
}
