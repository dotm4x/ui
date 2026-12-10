import { Paragraph } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import {
  DocumentationTable,
  DocumentationTableBody,
  DocumentationTableCell,
  DocumentationTableHead,
  DocumentationTableHeader,
  DocumentationTableRow,
} from './documentation-table.tsx'
import { usePageData } from './page-data.tsx'
import { prose } from './prose.tsx'

/** The props of a part, read from the library: its types and their comments. */
export function ApiProps({ of }: { of: string }): ReactElement {
  const part = usePageData().parts[of]

  if (!part) {
    throw new Error(`There are no props of "${of}".`)
  }

  const { props, experimental } = part

  return (
    <>
      {experimental ? (
        <Paragraph>
          <strong>Experimental:</strong> it may change in any release.
        </Paragraph>
      ) : null}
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
                <code>{prop.type}</code>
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
    </>
  )
}
