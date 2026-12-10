import { llmsIndex } from '#/documentation/llms.ts'
import { loadDocumentation } from '#/documentation/pages.ts'
import { siteUrl } from '#/documentation/site-url.ts'

export async function GET(): Promise<Response> {
  const { pages } = await loadDocumentation()

  return new Response(llmsIndex(pages, siteUrl), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
