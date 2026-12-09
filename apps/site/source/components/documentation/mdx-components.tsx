import type { MDXComponents } from 'mdx/types'

import { Changelog } from '#/components/changelog/index.ts'
import { ComponentGallery } from '#/components/component-gallery/index.ts'
import { Contributors } from '#/components/contributors/index.ts'
import { DoDont } from '#/components/guideline-examples/index.ts'
import { TokenReference } from '#/components/token-reference/index.ts'
import type { DocumentationPage } from '#/documentation/types.ts'

import { ApiProps } from './api-props.tsx'
import { ApiType, ApiTypes } from './api-types.tsx'
import { ClientTab, ClientTabs } from './client-tabs.tsx'
import { Demo } from './demo.tsx'
import { Action } from './documentation-action.tsx'
import { DocumentationCallout } from './documentation-callout.tsx'
import { DocumentationPre } from './documentation-code-block.tsx'
import { createHeading } from './documentation-heading.tsx'
import { DocumentationLink } from './documentation-link.tsx'
import {
  DocumentationTable,
  DocumentationTableBody,
  DocumentationTableCell,
  DocumentationTableHead,
  DocumentationTableHeader,
  DocumentationTableRow,
} from './documentation-table.tsx'
import { AvatarEditor, IconGallery } from './lazy.tsx'
import { PackageManagerTabs } from './package-manager-tabs.tsx'
import { PageList } from './page-list.tsx'

/** The elements and components that a page can use without importing them. */
export function createMdxComponents(
  page: DocumentationPage,
  pages: readonly DocumentationPage[],
): MDXComponents {
  const elements: MDXComponents = {
    table: DocumentationTable,
    thead: DocumentationTableHeader,
    tbody: DocumentationTableBody,
    tr: DocumentationTableRow,
    th: DocumentationTableHead,
    td: DocumentationTableCell,
    a: DocumentationLink,
    h2: createHeading('h2'),
    h3: createHeading('h3'),
    h4: createHeading('h4'),
    pre: DocumentationPre,
    Callout: DocumentationCallout,
  }

  return {
    ...elements,
    Changelog: () => <Changelog components={elements} />,
    ComponentGallery: () => <ComponentGallery current={page} pages={pages} />,
    TokenReference,
    Demo: ({ name }: { name: string }) => <Demo page={page} name={name} />,
    PackageManagerTabs,
    Action,
    ClientTabs,
    ClientTab,
    PageList: () => <PageList current={page} pages={pages} />,
    IconGallery,
    AvatarEditor,
    Contributors,
    ApiProps,
    ApiType,
    ApiTypes: () => <ApiTypes page={page} />,
    DoDont,
  }
}
