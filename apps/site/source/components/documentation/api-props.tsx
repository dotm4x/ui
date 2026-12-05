import type { ReactElement } from 'react'

import { readProps } from '#/documentation/build/props.ts'
import { typeNames } from '#/documentation/build/types.ts'

import {
  DocumentationTable,
  DocumentationTableBody,
  DocumentationTableCell,
  DocumentationTableHead,
  DocumentationTableHeader,
  DocumentationTableRow,
} from './documentation-table.tsx'
import { prose } from './prose.tsx'

/** The props of a part, read from the library: its types and their comments. */
export async function ApiProps({ of }: { of: string }): Promise<ReactElement> {
  const props = await readProps(of)

  return (
    <DocumentationTable aria-label={`Props of ${of}`}>
      <DocumentationTableHeader>
        <DocumentationTableRow>
          <DocumentationTableHead>Prop</DocumentationTableHead>
          <DocumentationTableHead>Type</DocumentationTableHead>
          <DocumentationTableHead>Default</DocumentationTableHead>
          <DocumentationTableHead>Description</DocumentationTableHead>
        </DocumentationTableRow>
      </DocumentationTableHeader>
      <DocumentationTableBody>
        {props.map((prop) => (
          <DocumentationTableRow key={prop.name}>
            <DocumentationTableCell>
              <code>{prop.name}</code>
            </DocumentationTableCell>
            <DocumentationTableCell>
              <code data-types={typeNames(prop.type).join(' ') || undefined}>{prop.type}</code>
            </DocumentationTableCell>
            <DocumentationTableCell>
              {prop.fallback ? prose(prop.fallback) : (prop.required && 'Required') || '—'}
            </DocumentationTableCell>
            <DocumentationTableCell>
              {prop.description ? prose(prop.description) : '—'}
            </DocumentationTableCell>
          </DocumentationTableRow>
        ))}
      </DocumentationTableBody>
    </DocumentationTable>
  )
}
