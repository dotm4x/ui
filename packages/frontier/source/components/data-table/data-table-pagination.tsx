'use client'

import type { RowData } from '@tanstack/react-table'
import { type ReactElement, useId } from 'react'

import { Pagination } from '../pagination/pagination.js'
import { Select } from '../select/select.js'

import type { TDataTablePaginationProps } from './types.js'

const defaultPageSizes = [10, 20, 25, 30, 40, 50]

/** Page size, selection count, and numbered page navigation. */
export function DataTablePagination<TData extends RowData>({
  table,
  pageSizeOptions = defaultPageSizes,
  showSelectionCount = true,
  pageSizeLabel = 'Rows per page',
  getPageLabel = (page, pageCount) => `Page ${String(page)} of ${String(pageCount)}`,
  getSelectionLabel = (selected, total) =>
    `${String(selected)} of ${String(total)} row(s) selected.`,
}: TDataTablePaginationProps<TData>): ReactElement {
  const pageSizeLabelId = useId()
  const pageIndex = table.state.pagination.pageIndex
  const pageSize = table.state.pagination.pageSize
  const pageCount = table.getPageCount()
  const selectedCount = table.getFilteredSelectedRowModel().rows.length
  const rowCount = table.getFilteredRowModel().rows.length

  return (
    <div className="frontier-data-table__pagination">
      {showSelectionCount ? (
        <span className="frontier-data-table__selection" aria-live="polite">
          {getSelectionLabel(selectedCount, rowCount)}
        </span>
      ) : null}
      <div className="frontier-data-table__pagination-controls">
        <div className="frontier-data-table__page-size">
          <span id={pageSizeLabelId}>{pageSizeLabel}</span>
          <Select
            onValueChange={(value) => {
              if (value) {
                table.setPageSize(Number(value))
              }
            }}
            value={String(pageSize)}
          >
            <Select.Trigger aria-labelledby={pageSizeLabelId}>
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <Select.Content>
              {pageSizeOptions.map((size) => (
                <Select.Item key={size} value={String(size)}>
                  {size}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </div>
        <span className="frontier-data-table__page-info">
          {getPageLabel(pageIndex + 1, Math.max(pageCount, 1))}
        </span>
        <Pagination
          onPageChange={(page) => {
            table.setPageIndex(page - 1)
          }}
          page={pageIndex + 1}
          pageCount={pageCount}
          showFirstLast
          size="small"
        />
      </div>
    </div>
  )
}
