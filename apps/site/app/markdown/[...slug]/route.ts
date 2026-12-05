import { markdownPath, pageMarkdown } from '#/documentation/markdown.ts'
import { loadDocumentation } from '#/documentation/pages.ts'

export const dynamic = 'force-static'
export const dynamicParams = false

/** One Markdown file for each page of the documentation. */
export async function generateStaticParams(): Promise<{ slug: string[] }[]> {
  const { pages } = await loadDocumentation()

  return pages.map((page) => ({ slug: markdownPath(page).split('/').slice(2) }))
}

async function respond(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> },
): Promise<Response> {
  const wanted = `/markdown/${(await params).slug.join('/')}`
  const { pages } = await loadDocumentation()
  const page = pages.find((candidate) => markdownPath(candidate) === wanted)

  if (!page) {
    return new Response('Not found', { status: 404 })
  }

  return new Response(await pageMarkdown(page), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}

// The name Next.js looks for.
export { respond as GET }
