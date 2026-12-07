import { llmsIndex } from '#/documentation/llms.js'
import { loadDocumentation } from '#/documentation/pages.js'
import { siteUrl } from '#/documentation/site-url.js'

export const dynamic = 'force-static'

async function respond(): Promise<Response> {
  const { pages } = await loadDocumentation()

  return new Response(llmsIndex(pages, siteUrl), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}

// The name Next.js looks for.
export { respond as GET }
