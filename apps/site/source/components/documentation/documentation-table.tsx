'use client'

import { Table } from '@rayscale/frontier'
import type { ComponentPropsWithoutRef, ReactElement } from 'react'

type CellAlign = 'start' | 'center' | 'end'

const cellAlignments: { [align: string]: CellAlign | undefined } = {
  left: 'start',
  center: 'center',
  right: 'end',
}

function cellAlign(align: string | undefined): CellAlign | undefined {
  return align === undefined ? undefined : cellAlignments[align]
}

/** The elements of a Markdown table, rendered with the table component. */
export function DocumentationTable(props: ComponentPropsWithoutRef<'table'>): ReactElement {
  return <Table {...props} />
}

export function DocumentationTableHeader(props: ComponentPropsWithoutRef<'thead'>): ReactElement {
  return <Table.Header {...props} />
}

export function DocumentationTableBody(props: ComponentPropsWithoutRef<'tbody'>): ReactElement {
  return <Table.Body {...props} />
}

export function DocumentationTableRow(props: ComponentPropsWithoutRef<'tr'>): ReactElement {
  return <Table.Row {...props} />
}

export function DocumentationTableHead({
  align,
  ...props
}: ComponentPropsWithoutRef<'th'>): ReactElement {
  return <Table.Head {...props} align={cellAlign(align)} />
}

export function DocumentationTableCell({
  align,
  ...props
}: ComponentPropsWithoutRef<'td'>): ReactElement {
  return <Table.Cell {...props} align={cellAlign(align)} />
}
