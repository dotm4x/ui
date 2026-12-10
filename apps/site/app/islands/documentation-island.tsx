import { type ComponentProps, type ReactElement, useMemo } from 'react'

import { ComponentInstallation } from '#/components/documentation/component-installation.tsx'
import { DocumentationPageFrame } from '#/components/documentation/documentation-page-frame.tsx'
import { DocumentationPageHeader } from '#/components/documentation/documentation-page-header.tsx'
import { DocumentationPager } from '#/components/documentation/documentation-pager.tsx'
import { DocumentationLayout } from '#/components/documentation/index.ts'
import { createMdxComponents } from '#/components/documentation/mdx-components.tsx'
import { PageActions } from '#/components/documentation/page-actions.tsx'
import { type PageData, pageDataContext } from '#/components/documentation/page-data.tsx'
import { SimilarComponents } from '#/components/documentation/similar-components.tsx'
import type { Installation } from '#/documentation/component-pages.ts'
import { runMdx } from '#/documentation/run-mdx.ts'
import type { NavigationPage } from '#/documentation/types.ts'

import { SiteRoot } from './site-root.tsx'

interface Props {
  pathname: string
  navigation: readonly NavigationPage[]
  data: PageData
  code: string
  actions: ComponentProps<typeof PageActions>
  neighbours: ComponentProps<typeof DocumentationPager>
  installation: Installation | undefined
  similar: ComponentProps<typeof SimilarComponents>['cards'] | undefined
}

export default function DocumentationIsland({
  pathname,
  navigation,
  data,
  code,
  actions,
  neighbours,
  installation,
  similar,
}: Props): ReactElement {
  const Content = useMemo(() => runMdx(code), [code])
  const components = useMemo(() => createMdxComponents(data.page, data.pages), [data])

  return (
    <SiteRoot pathname={pathname}>
      <DocumentationLayout pages={navigation}>
        {/* The island outlives a move between pages, so the menu keeps its place. The page does
            not: each one starts anew. */}
        <pageDataContext.Provider key={pathname} value={data}>
          <DocumentationPageFrame
            header={
              <DocumentationPageHeader page={data.page} actions={<PageActions {...actions} />} />
            }
            pager={<DocumentationPager {...neighbours} />}
          >
            {installation ? <ComponentInstallation {...installation} /> : null}
            <Content components={components} />
            {similar ? <SimilarComponents cards={similar} /> : null}
          </DocumentationPageFrame>
        </pageDataContext.Provider>
      </DocumentationLayout>
    </SiteRoot>
  )
}
