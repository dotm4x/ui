import { markdownPath, pageMarkdown } from '#/documentation/markdown.ts'
import { loadDocumentation } from '#/documentation/pages.ts'
import type { DocumentationPage } from '#/documentation/types.ts'

/** One Markdown file for each page of the documentation. */
export async function getStaticPaths(): Promise<
  { params: { slug: string | undefined }; props: { page: DocumentationPage } }[]
> {
  const { pages } = await loadDocumentation()

  return pages.map((page) => ({
    params: { slug: markdownPath(page).split('/').slice(2).join('/') },
    props: { page },
  }))
}

export async function GET({ props }: { props: { page: DocumentationPage } }): Promise<Response> {
  return new Response(await pageMarkdown(props.page), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
