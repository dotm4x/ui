import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { readReleases } from '#/components/changelog/read-releases.ts'
import { readGallery } from '#/components/component-gallery/read-gallery.ts'
import type { PageData } from '#/components/documentation/page-data.tsx'
import { readTokenGroups } from '#/components/token-reference/read-token-groups.ts'
import { demoLocation } from '#/documentation/demos.ts'
import { contentDirectory } from '#/documentation/pages.ts'
import type { DocumentationPage } from '#/documentation/types.ts'

import { pageTypeNames, readExperimental, readProps } from './props.ts'
import { readTypes } from './types.ts'

/** The values of one attribute across every use of an element in a page. */
function used(source: string, element: string, attribute: string): string[] {
  const pattern = new RegExp(`<${element}\\s+${attribute}="([^"]+)"`, 'g')

  return [...new Set(Array.from(source.matchAll(pattern), (match) => match[1] ?? ''))]
}

async function readByName<TValue>(
  names: readonly string[],
  read: (name: string) => Promise<TValue>,
): Promise<{ [name: string]: TValue }> {
  return Object.fromEntries(
    await Promise.all(names.map(async (name) => [name, await read(name)] as const)),
  )
}

export async function loadPageData(
  page: DocumentationPage,
  pages: readonly DocumentationPage[],
): Promise<PageData> {
  const source = await readFile(join(contentDirectory, page.file), 'utf8')
  const has = (element: string) => source.includes(`<${element}`)
  const place = page.treePath ?? page.path
  const shown = used(source, 'ApiType', 'name')

  return {
    page,
    pages: has('PageList')
      ? pages.filter((other) => (other.treePath ?? other.path).startsWith(`${place}/`))
      : [],
    demos: await readByName(used(source, 'Demo', 'name'), async (name) => {
      const { directory, file } = demoLocation(page, name)
      const code = await readFile(join(contentDirectory, directory, 'demos', file), 'utf8')

      return { directory, file, source: code.trim() }
    }),
    parts: await readByName(used(source, 'ApiProps', 'of'), async (of) => ({
      props: await readProps(of),
      experimental: await readExperimental(of),
    })),
    types: await readByName(shown, async (name) => {
      const [type] = await readTypes([name])

      if (!type) {
        throw new Error(`The library exports no type "${name}".`)
      }

      return type
    }),
    pageTypes: has('ApiTypes')
      ? (await readTypes(await pageTypeNames(source))).filter(({ name }) => !shown.includes(name))
      : [],
    gallery: has('ComponentGallery') ? readGallery(page, pages) : [],
    tokens: has('TokenReference') ? await readTokenGroups() : [],
    releases: has('Changelog') ? await readReleases() : [],
  }
}
