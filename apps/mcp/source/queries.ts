import type { TComponent, TContent, TRelease } from './content.js'

export interface TMatch {
  kind: 'component' | 'guideline' | 'page'
  id: string
  title: string
  excerpt: string
}

export interface TIconMatch {
  component: string
  description: string
  import: string
}

// Words a question is made of that say nothing about what it looks for, in English and Spanish.
const empty = new Set(
  (
    'a an and are as at be can component do does for from how i in is it make me my of on or the ' +
    'this to use what when which with you como con de del el en es la las lo los para por que un una'
  ).split(' '),
)

function wordsOf(query: string): string[] {
  const words = query
    .toLowerCase()
    .split(/[^\p{L}\p{N}-]+/u)
    .filter(Boolean)
  const meaningful = words.filter((word) => !empty.has(word))

  return meaningful.length > 0 ? meaningful : words
}

/**
 * How well a text answers the words. Those found weigh by where they are, and a text that has more
 * of them comes before one that repeats fewer. More than half have to be there.
 */
function score(words: string[], title: string, summary: string, body: string): number {
  const fields = [title.toLowerCase(), summary.toLowerCase(), body.toLowerCase()] as const
  let total = 0
  let found = 0

  for (const word of words) {
    const points =
      (fields[0].includes(word) ? 10 : 0) +
      (fields[1].includes(word) ? 4 : 0) +
      Math.min(fields[2].split(word).length - 1, 3)

    found += points > 0 ? 1 : 0
    total += points
  }

  return found * 2 > words.length ? found * 100 + total : 0
}

function excerpt(body: string, words: string[]): string {
  const at = Math.max(0, body.toLowerCase().indexOf(words[0] ?? ''))

  return body
    .slice(Math.max(0, at - 60), at + 140)
    .replaceAll(/\s+/g, ' ')
    .trim()
}

export function searchDocs(content: TContent, query: string, limit = 8): TMatch[] {
  const words = wordsOf(query)

  if (words.length === 0) {
    return []
  }

  const entries = [
    ...content.guidelines.map((item) => ({
      kind: 'guideline' as const,
      id: item.id,
      title: item.title,
      summary: '',
      body: item.body,
    })),
    ...content.components.map((item) => ({
      kind: 'component' as const,
      id: item.name,
      title: item.title,
      summary: item.description,
      body: item.body,
    })),
    ...content.pages.map((item) => ({
      kind: 'page' as const,
      id: item.path || 'index',
      title: item.title,
      summary: item.description,
      body: item.body,
    })),
  ]

  const asked = ` ${words.join(' ')} `
  // A title asked for in full, such as "date picker", comes first.
  const named = (title: string) => (asked.includes(` ${title.toLowerCase()} `) ? 1000 : 0)

  return entries
    .map((entry) => ({
      entry,
      points: score(words, entry.title, entry.summary, entry.body) + named(entry.title),
    }))
    .filter(({ points }) => points > 0)
    .sort((a, b) => b.points - a.points)
    .slice(0, limit)
    .map(({ entry }) => ({
      kind: entry.kind,
      id: entry.id,
      title: entry.title,
      excerpt: entry.summary || excerpt(entry.body, words),
    }))
}

export const listGuidelines = (content: TContent): { id: string; title: string }[] =>
  content.guidelines.map(({ id, title }) => ({ id, title }))

export const getGuideline = (content: TContent, id: string): string | undefined =>
  content.guidelines.find((item) => item.id === id)?.body

export const listComponents = (
  content: TContent,
  group?: string,
): { name: string; group: string; description: string }[] =>
  content.components
    .filter((item) => !group || item.group === group)
    .map(({ name, group: of, description }) => ({ name, group: of, description }))

/** A component by its folder name, its title, or the name it is imported with. */
export function findComponent(content: TContent, name: string): TComponent | undefined {
  const plain = (text: string) => text.toLowerCase().replaceAll(/[^a-z0-9]/g, '')

  return content.components.find(
    (item) => plain(item.name) === plain(name) || plain(item.title) === plain(name),
  )
}

export function findIcons(content: TContent, query: string, limit = 12): TIconMatch[] {
  // Every result is an icon, so the word says nothing here.
  const words = wordsOf(query).filter((word) => !/^(icons?|icono)$/.test(word))

  return content.icons
    .map((icon) => ({
      icon,
      points: score(
        words,
        `${icon.component} ${icon.name}`,
        icon.keywords.join(' '),
        icon.description,
      ),
    }))
    .filter(({ points }) => words.length > 0 && points > 0)
    .sort((a, b) => b.points - a.points)
    .slice(0, limit)
    .map(({ icon }) => ({
      component: icon.component,
      description: icon.description,
      import: `import { ${icon.component} } from '@rayscale/frontier'`,
    }))
}

export function searchDemos(
  content: TContent,
  query: string,
  limit = 8,
): { component: string; demo: string }[] {
  const words = wordsOf(query)

  return content.components
    .flatMap((item) =>
      Object.entries(item.demos).map(([demo, source]) => ({
        component: item.name,
        demo,
        points: score(words, `${item.title} ${demo}`, item.description, source),
      })),
    )
    .filter(({ points }) => words.length > 0 && points > 0)
    .sort((a, b) => b.points - a.points)
    .slice(0, limit)
    .map(({ component, demo }) => ({ component, demo }))
}

/** The props a component and its parts declare. */
export function getProps(content: TContent, name: string): object | undefined {
  const plain = (text: string) => text.toLowerCase().replaceAll(/[^a-z0-9]/g, '')
  const found = Object.entries(content.api.components).find(([key]) => plain(key) === plain(name))

  if (!found) {
    return undefined
  }

  const [component, { props, parts = {}, methods }] = found

  return {
    component,
    version: content.version,
    ...(methods ? { methods } : {}),
    ...(props ? { props } : {}),
    parts: Object.fromEntries(
      Object.entries(parts).map(([part, value]) => [`${component}.${part}`, value.props]),
    ),
  }
}

/** What changed after a version, newest first. Without one, what is unreleased and the last release. */
export function getChanges(content: TContent, since?: string): TRelease[] | undefined {
  if (since === undefined) {
    return content.changes.slice(0, 2)
  }

  const at = content.changes.findIndex(({ version }) => version === since)

  return at === -1 ? undefined : content.changes.slice(0, at)
}
