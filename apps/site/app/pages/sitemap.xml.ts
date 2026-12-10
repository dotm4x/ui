import { catalog } from '@dotm4x/ui-themes/options'

import { loadDocumentation } from '#/documentation/pages.ts'
import { siteUrl } from '#/documentation/site-url.ts'

export async function GET(): Promise<Response> {
  const { pages } = await loadDocumentation()
  const themes = catalog.map(({ theme }) => `/themes/${theme.name}`)
  const urls = ['/', '/themes', '/playground', ...themes, ...pages.map((page) => page.path)]
    .map((path) => `<url><loc>${siteUrl}${path}</loc></url>`)
    .join('\n')

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  )
}
