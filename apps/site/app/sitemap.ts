import type { MetadataRoute } from 'next'

import { catalog } from '#/components/theme-editor/options.js'
import { loadDocumentation } from '#/documentation/pages.js'
import { siteUrl } from '#/documentation/site-url.js'

export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { pages } = await loadDocumentation()

  const themes = catalog.map(({ theme }) => `/themes/${theme.name}`)

  return ['/', '/themes', '/themes/editor', ...themes, ...pages.map((page) => page.path)].map(
    (path) => ({
      url: new URL(path, siteUrl).href,
    }),
  )
}
