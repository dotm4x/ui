import type { ReactElement } from 'react'

import { IconPage } from '#/components/documentation/icon-page.tsx'
import { DocumentationLayout } from '#/components/documentation/index.ts'
import type { NavigationPage } from '#/documentation/types.ts'

import { SiteRoot } from './site-root.tsx'

export default function IconIsland({
  pathname,
  navigation,
  name,
}: {
  pathname: string
  navigation: readonly NavigationPage[]
  name: string
}): ReactElement {
  return (
    <SiteRoot pathname={pathname}>
      <DocumentationLayout pages={navigation}>
        <IconPage name={name} />
      </DocumentationLayout>
    </SiteRoot>
  )
}
