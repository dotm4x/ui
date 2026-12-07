// Gathers what the server answers with from the repository, so it matches the version it ships with.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

import { iconMetadata } from '../../../packages/frontier/source/icons/metadata.generated.ts'

import { extractApi } from './extract-api.mjs'
import { readBlocks, readChanges, renderPage } from './render.mjs'

const root = fileURLToPath(new URL('../../..', import.meta.url))
const guidelinesRoot = join(root, 'guidelines')
const pagesRoot = join(root, 'apps/site/documentation/content')

const files = (directory) =>
  readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(directory, join(entry.parentPath, entry.name)))
    .sort()

const guidelines = files(guidelinesRoot)
  .filter((file) => file.endsWith('.md') && !/^(AGENTS|CLAUDE)\.md$/.test(basename(file)))
  .map((file) => {
    const body = readFileSync(join(guidelinesRoot, file), 'utf8')

    return {
      id: file.replace(/\.md$/, '').replace(/\/?README$/, '') || 'overview',
      title: /^#\s+(.+)$/m.exec(body)?.[1] ?? file,
      body,
    }
  })

/** Reads the `key: value` lines between the dashes at the top of a page. */
function parsePage(source) {
  const [, head = '', body = source] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source) ?? []
  const meta = Object.fromEntries(
    head.split('\n').flatMap((line) => {
      const [, key, value] = /^(\w+):\s*(.*)$/.exec(line) ?? []

      return key ? [[key, value]] : []
    }),
  )

  return { meta, body: body.trim() }
}

const libraryRoot = join(root, 'packages/frontier')
const changes = readChanges(root)
const api = extractApi(libraryRoot)
const pages = []
const components = []

for (const file of files(pagesRoot).filter((name) => name.endsWith('.mdx'))) {
  const { meta, body } = parsePage(readFileSync(join(pagesRoot, file), 'utf8'))
  const path = file.replace(/\.mdx$/, '').replace(/\/?index$/, '')
  const page = {
    path,
    title: meta.title ?? path,
    description: meta.description ?? '',
    // The server reads text: demos, the changelog, and other tags become what they show.
    body: renderPage(body, join(pagesRoot, path), changes, api.components, api.types),
  }
  const [, group, name] = /^components\/([^/]+)\/([^/]+)$/.exec(path) ?? []

  if (!name) {
    pages.push(page)
    continue
  }

  const demos = join(pagesRoot, path, 'demos')
  components.push({
    ...page,
    name,
    group,
    demos: existsSync(demos)
      ? Object.fromEntries(
          files(demos)
            .filter((demo) => demo.endsWith('.tsx'))
            .map((demo) => [demo.replace(/\.tsx$/, ''), readFileSync(join(demos, demo), 'utf8')]),
        )
      : {},
  })
}

const icons = iconMetadata.map(({ component, name, description, keywords, aliases }) => ({
  component,
  name,
  description,
  keywords: [...keywords, ...aliases.map((alias) => alias.name ?? alias)],
}))

const tokensRoot = join(root, 'packages/frontier/source/styles/tokens')
const tokens = files(tokensRoot)
  .filter((file) => file.endsWith('.css'))
  .map((file) => readFileSync(join(tokensRoot, file), 'utf8'))
  .join('\n')
const { version } = JSON.parse(readFileSync(join(root, 'packages/frontier/package.json'), 'utf8'))

writeFileSync(
  new URL('../source/content.generated.json', import.meta.url),
  JSON.stringify({
    guidelines,
    pages,
    components,
    icons,
    tokens,
    version,
    changes,
    blocks: readBlocks(join(root, 'apps/site/source/pages/home/blocks.tsx')),
    api,
  }),
)
console.log(
  `${guidelines.length} guidelines, ${pages.length} pages, ${components.length} components, ${icons.length} icons`,
)
