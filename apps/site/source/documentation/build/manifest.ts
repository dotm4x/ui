import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { parse } from 'yaml'

import type { DocumentationFrontmatter, DocumentationPage } from '../types.ts'

const pageFile = 'index.mdx'
const ignoredFolders = new Set(['assets', 'demos', 'node_modules'])
const statuses = new Set(['draft', 'beta', 'stable'])

function foldersOf(file: string): string[] {
  return file.replaceAll('\\', '/').split('/').slice(0, -1)
}

/**
 * Maps a content file, relative to the content directory, to its URL path. The group of a
 * component is left out of its address.
 */
export function pagePathFromFile(file: string): string {
  const folders = foldersOf(file)
  const segments =
    folders[0] === 'components' && folders.length === 3 ? [folders[0], folders[2]] : folders

  return ['/documentation', ...segments].join('/')
}

/** Reads and validates the frontmatter block at the top of a page. */
export function parseFrontmatter(source: string, file: string): DocumentationFrontmatter {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source)

  if (!match?.[1]) {
    throw new Error(`${file}: the page needs a frontmatter block.`)
  }

  const data: unknown = parse(match[1])

  if (typeof data !== 'object' || data === null) {
    throw new Error(`${file}: the frontmatter must be a mapping.`)
  }

  const record = data as Record<string, unknown>

  if (typeof record.title !== 'string' || record.title === '') {
    throw new Error(`${file}: the frontmatter needs a title.`)
  }

  const frontmatter: DocumentationFrontmatter = { title: record.title }

  if (typeof record.description === 'string') {
    frontmatter.description = record.description
  }

  if (typeof record.order === 'number') {
    frontmatter.order = record.order
  }

  if (typeof record.icon === 'string') {
    frontmatter.icon = record.icon
  }

  if (record.status !== undefined) {
    if (typeof record.status !== 'string' || !statuses.has(record.status)) {
      throw new Error(`${file}: the status must be draft, beta, or stable.`)
    }

    frontmatter.status = record.status as NonNullable<DocumentationFrontmatter['status']>
  }

  if (record.tags !== undefined) {
    if (!Array.isArray(record.tags) || !record.tags.every((tag) => typeof tag === 'string')) {
      throw new Error(`${file}: the tags must be a list of words.`)
    }

    frontmatter.tags = record.tags
  }

  if (typeof record.sidebar === 'boolean') {
    frontmatter.sidebar = record.sidebar
  }

  return frontmatter
}

async function collect(
  directory: string,
  prefix: string,
  pages: DocumentationPage[],
): Promise<void> {
  const entries = await readdir(directory, { withFileTypes: true })

  for (const entry of entries) {
    const relative = prefix === '' ? entry.name : `${prefix}/${entry.name}`

    if (entry.isDirectory() && !ignoredFolders.has(entry.name) && !entry.name.startsWith('.')) {
      await collect(join(directory, entry.name), relative, pages)
    } else if (entry.isFile() && entry.name === pageFile) {
      const source = await readFile(join(directory, entry.name), 'utf8')

      const path = pagePathFromFile(relative)
      const treePath = ['/documentation', ...foldersOf(relative)].join('/')

      pages.push({
        path,
        ...(treePath === path ? {} : { treePath }),
        file: relative,
        frontmatter: parseFrontmatter(source, relative),
      })
    }
  }
}

/** Lists the pages under a content directory, sorted by path. */
export async function scanDocumentationContent(directory: string): Promise<DocumentationPage[]> {
  const pages: DocumentationPage[] = []

  await collect(directory, '', pages)

  return pages.sort((a, b) => a.path.localeCompare(b.path))
}
