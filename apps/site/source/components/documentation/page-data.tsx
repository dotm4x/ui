import { createContext, useContext } from 'react'

import type { ReleaseSource } from '#/components/changelog/changelog.tsx'
import type { ComponentGroup } from '#/components/component-gallery/component-gallery.tsx'
import type { TokenGroup } from '#/components/token-reference/token-reference.tsx'
import type { PropDoc } from '#/documentation/build/props.ts'
import type { TypeDoc } from '#/documentation/build/types.ts'
import type { DocumentationPage } from '#/documentation/types.ts'

export interface DemoData {
  directory: string
  file: string
  source: string
}

export interface PartData {
  props: PropDoc[]
  experimental: boolean
}

/** Everything a page shows that has to be read from files, worked out while the site is built. */
export interface PageData {
  page: DocumentationPage
  /** The pages under this one, for the lists. */
  pages: DocumentationPage[]
  demos: { [name: string]: DemoData }
  parts: { [of: string]: PartData }
  /** Types shown in place, by name. */
  types: { [name: string]: TypeDoc }
  /** Types for the Types section. */
  pageTypes: TypeDoc[]
  gallery: ComponentGroup[]
  tokens: TokenGroup[]
  releases: ReleaseSource[]
}

export const pageDataContext = createContext<PageData | null>(null)

export function usePageData(): PageData {
  const data = useContext(pageDataContext)

  if (!data) {
    throw new Error('usePageData must be used inside a documentation page.')
  }

  return data
}
