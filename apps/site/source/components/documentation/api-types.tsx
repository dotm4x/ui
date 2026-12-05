import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import type { ReactElement } from 'react'

import { pageTypeNames } from '#/documentation/build/props.ts'
import { readTypes, type TTypeDoc } from '#/documentation/build/types.ts'
import { contentDirectory } from '#/documentation/pages.ts'
import type { TDocumentationPage } from '#/documentation/types.ts'

import {
  DocumentationTable,
  DocumentationTableBody,
  DocumentationTableCell,
  DocumentationTableHead,
  DocumentationTableHeader,
  DocumentationTableRow,
} from './documentation-table.tsx'
import { prose } from './prose.tsx'

function TypeBody({ type }: { type: TTypeDoc }): ReactElement {
  return (
    <>
      {type.description && <p>{prose(type.description)}</p>}
      {type.definition && (
        <p>
          <code>{type.definition}</code>
        </p>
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
export async function ApiType({ name }: { name: string }): Promise<ReactElement> {
  const [type] = await readTypes([name])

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
export async function ApiTypes({ page }: { page: TDocumentationPage }): Promise<ReactElement> {
  const source = await readFile(join(contentDirectory, page.file), 'utf8')
  // Those already shown in place are not shown again.
  const shown = new Set(
    [...source.matchAll(/<ApiType name="([^"]+)" \/>/g)].map(([, name]) => name),
  )
  const types = (await readTypes(await pageTypeNames(source))).filter(
    (type) => !shown.has(type.name),
  )

  return (
    <>
      {types.map((type) => (
        <section key={type.name}>
          <h3 id={`type-${type.name.toLowerCase()}`}>{type.name}</h3>
          <TypeBody type={type} />
        </section>
      ))}
    </>
  )
}
