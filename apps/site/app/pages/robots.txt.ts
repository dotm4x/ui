import { siteUrl } from '#/documentation/site-url.ts'

export function GET(): Response {
  return new Response(`User-Agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
}
