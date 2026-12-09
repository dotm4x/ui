import { forwardRef } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import type {
  TableAlign,
  TableBodyProps,
  TableCaptionProps,
  TableCellProps,
  TableFooterProps,
  TableHeaderProps,
  TableHeadProps,
  TableProps,
  TableRowProps,
} from '../types.js'

function alignClass(prefix: string, align: TableAlign | undefined) {
  return align && align !== 'start' ? `${prefix}--${align}` : undefined
}

export const TableRoot = forwardRef<HTMLTableElement, TableProps>(function TableRoot(
  { children, className, containerClassName, ...props },
  ref,
) {
  return (
    <div className={classNames('m4x-table__scroll', containerClassName)}>
      <table ref={ref} className={classNames('m4x-table', className)} {...props}>
        {children}
      </table>
    </div>
  )
})

export const TableCaption = forwardRef<HTMLTableCaptionElement, TableCaptionProps>(
  function TableCaption({ className, ...props }, ref) {
    return <caption ref={ref} className={classNames('m4x-table__caption', className)} {...props} />
  },
)

export const TableHeader = forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  function TableHeader({ className, ...props }, ref) {
    return <thead ref={ref} className={classNames('m4x-table__header', className)} {...props} />
  },
)

export const TableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(function TableBody(
  { className, ...props },
  ref,
) {
  return <tbody ref={ref} className={classNames('m4x-table__body', className)} {...props} />
})

export const TableFooter = forwardRef<HTMLTableSectionElement, TableFooterProps>(
  function TableFooter({ className, ...props }, ref) {
    return <tfoot ref={ref} className={classNames('m4x-table__footer', className)} {...props} />
  },
)

export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(function TableRow(
  { className, selected = false, ...props },
  ref,
) {
  return (
    <tr
      ref={ref}
      data-state={selected ? 'selected' : undefined}
      className={classNames('m4x-table__row', className)}
      {...props}
    />
  )
})

export const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(function TableHead(
  { align = 'start', className, scope = 'col', sort, ...props },
  ref,
) {
  return (
    <th
      ref={ref}
      scope={scope}
      aria-sort={sort}
      className={classNames('m4x-table__head', alignClass('m4x-table__head', align), className)}
      {...props}
    />
  )
})

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  { align = 'start', className, ...props },
  ref,
) {
  return (
    <td
      ref={ref}
      className={classNames('m4x-table__cell', alignClass('m4x-table__cell', align), className)}
      {...props}
    />
  )
})
