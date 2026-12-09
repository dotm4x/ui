'use client'

import type { RowData } from '@tanstack/react-table'
import { type ReactElement, useId } from 'react'

import { useMessages } from '../../internal/i18n/messages.js'
import { Pagination } from '../../navigation/pagination/pagination.js'
import { Select } from '../../selection/select/select.js'

import { messages } from './messages.js'
import type { DataTablePaginationProps } from './types.js'

const defaultPageSizes = [10, 20, 25, 30, 40, 50]

/** Page size, selection count, and numbered page navigation. */
export function DataTablePagination<TData extends RowData>({
  table,
  pageSizeOptions = defaultPageSizes,
  showSelectionCount = true,
  pageSizeLabel: pageSizeLabelProp,
  getPageLabel: getPageLabelProp,
  getSelectionLabel: getSelectionLabelProp,
}: DataTablePaginationProps<TData>): ReactElement {
  const text = useMessages(messages)
  const pageSizeLabel = pageSizeLabelProp ?? text.rowsPerPage
  const getPageLabel = getPageLabelProp ?? text.pageOf
  const getSelectionLabel = getSelectionLabelProp ?? text.selected
  const pageSizeLabelId = useId()
  const pageIndex = table.state.pagination.pageIndex
  const pageSize = table.state.pagination.pageSize
  const pageCount = table.getPageCount()
  const selectedCount = table.getFilteredSelectedRowModel().rows.length
  const rowCount = table.getFilteredRowModel().rows.length

  return (
    <div className="m4x-data-table__pagination">
      {showSelectionCount ? (
        <span className="m4x-data-table__selection" aria-live="polite">
          {getSelectionLabel(selectedCount, rowCount)}
        </span>
      ) : null}
      <div className="m4x-data-table__pagination-controls">
        <div className="m4x-data-table__page-size">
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
        <span className="m4x-data-table__page-info">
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
