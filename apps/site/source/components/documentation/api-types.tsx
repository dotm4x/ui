import { Heading, Paragraph } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import type { TypeDoc } from '#/documentation/build/types.ts'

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

function TypeBody({ type }: { type: TypeDoc }): ReactElement {
  return (
    <>
      {type.description && <Paragraph>{prose(type.description)}</Paragraph>}
      {type.definition && (
        <Paragraph>
          <code>{type.definition}</code>
        </Paragraph>
      )}
      {type.fields.length > 0 && (
        <DocumentationTable aria-label={type.name}>
          <DocumentationTableHeader>
            <DocumentationTableRow>
              <DocumentationTableHead>Field</DocumentationTableHead>
              <DocumentationTableHead>Type</DocumentationTableHead>
              <DocumentationTableHead>Required</DocumentationTableHead>
              <DocumentationTableHead>Description</DocumentationTableHead>
            </DocumentationTableRow>
          </DocumentationTableHeader>
          <DocumentationTableBody>
            {type.fields.map((field) => (
              <DocumentationTableRow key={field.name}>
                <DocumentationTableCell>
                  <code>{field.name}</code>
                </DocumentationTableCell>
                <DocumentationTableCell>
                  <code>{field.type}</code>
                </DocumentationTableCell>
                <DocumentationTableCell>{field.required ? 'Yes' : '—'}</DocumentationTableCell>
                <DocumentationTableCell>
                  {field.description ? prose(field.description) : '—'}
                </DocumentationTableCell>
              </DocumentationTableRow>
            ))}
          </DocumentationTableBody>
        </DocumentationTable>
      )}
    </>
  )
}

/** One type, shown where the page talks about it. */
export function ApiType({ name }: { name: string }): ReactElement {
  const type = usePageData().types[name]

  if (!type) {
    throw new Error(`The library exports no type "${name}".`)
  }

  return (
    <div id={`type-${name.toLowerCase()}`}>
      <TypeBody type={type} />
    </div>
  )
}

/** The types that the tables of a page name, read from the library. */
export function ApiTypes(): ReactElement {
  return (
    <>
      {usePageData().pageTypes.map((type) => (
        <section key={type.name}>
          <Heading level={3} id={`type-${type.name.toLowerCase()}`}>
            {type.name}
          </Heading>
          <TypeBody type={type} />
        </section>
      ))}
    </>
  )
}
