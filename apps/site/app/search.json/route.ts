import { loadDocumentation } from '#/documentation/pages.ts'
import { searchGroups } from '#/documentation/search-entries.ts'

export const dynamic = 'force-static'

/** The pages the search offers, in one file that is read when it opens, not with every page. */
export async function GET(): Promise<Response> {
  const { pages } = await loadDocumentation()

  return Response.json(searchGroups(pages))
}
