import { catalog } from '@dotm4x/ui-themes/options'
import type { MetadataRoute } from 'next'

import { loadDocumentation } from '#/documentation/pages.ts'
import { siteUrl } from '#/documentation/site-url.ts'

export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { pages } = await loadDocumentation()

  const themes = catalog.map(({ theme }) => `/themes/${theme.name}`)

  return ['/', '/themes', '/themes/editor', ...themes, ...pages.map((page) => page.path)].map(
    (path) => ({
      url: `${siteUrl}${path}`,
    }),
  )
}
