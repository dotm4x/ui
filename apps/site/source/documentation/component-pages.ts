import type { DocumentationPage } from './types.ts'

const componentFile = /^components\/([^/]+)\/[^/]+\/index\.mdx$/

export function isComponentPage(page: DocumentationPage): boolean {
  return componentFile.test(page.file)
}

/** The group of a component, as a title: `Fields`. */
export function categoryOf(page: DocumentationPage): string {
  const [, group = ''] = componentFile.exec(page.file) ?? []

  return group.charAt(0).toUpperCase() + group.slice(1)
}

// Components kept out of the package entry, and the packages they need.
const optional: { [name: string]: readonly string[] | undefined } = {
  'model-viewer': ['@google/model-viewer', 'three'],
}

export interface Installation {
  /** Backticks mark code. */
  note: string
  commands: { pnpm: string; npm: string; yarn: string; bun: string }
}

export function installationOf(page: DocumentationPage): Installation {
  const name = page.path.split('/').at(-1) ?? ''
  const extra = optional[name]
  const packages = ['@rayscale/frontier', ...(extra ?? [])].join(' ')

  return {
    note: extra
      ? `Not part of the main entry: import it from \`@rayscale/frontier/${name}\`, and install the packages it needs.`
      : 'Included in the package. Nothing else to install.',
    commands: {
      pnpm: `pnpm add ${packages}`,
      npm: `npm install ${packages}`,
      yarn: `yarn add ${packages}`,
      bun: `bun add ${packages}`,
    },
  }
}

function wordsOf(text: string): string[] {
  return text.toLowerCase().match(/[a-z0-9]{3,}/g) ?? []
}

/**
 * The components closest to one: those sharing its rarer words, in the title, the tags, and the
 * description, with a small lead for the ones of its own group.
 */
export function similarPages(
  page: DocumentationPage,
  pages: readonly DocumentationPage[],
  limit = 6,
): DocumentationPage[] {
  const components = pages.filter(isComponentPage)
  const weights = new Map(
    components.map((candidate) => {
      const { title, tags = [], description = '' } = candidate.frontmatter
      const words = new Map(wordsOf(description).map((word) => [word, 1]))

      for (const word of wordsOf([title, ...tags].join(' '))) {
        words.set(word, 3)
      }

      return [candidate.path, words]
    }),
  )
  const used = new Map<string, number>()

  for (const words of weights.values()) {
    for (const word of words.keys()) {
      used.set(word, (used.get(word) ?? 0) + 1)
    }
  }

  const own = weights.get(page.path) ?? new Map<string, number>()
  const score = (candidate: DocumentationPage): number => {
    let total = categoryOf(candidate) === categoryOf(page) ? 2 : 0

    for (const [word, weight] of weights.get(candidate.path) ?? []) {
      const mine = own.get(word)

      if (mine) {
        // A word most components use, such as "the", weighs next to nothing.
        total += Math.min(mine, weight) * Math.log(components.length / (used.get(word) ?? 1))
      }
    }

    return total
  }

  return components
    .filter((candidate) => candidate.path !== page.path)
    .map((candidate) => ({ candidate, score: score(candidate) }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.candidate.frontmatter.title.localeCompare(b.candidate.frontmatter.title),
    )
    .slice(0, limit)
    .map(({ candidate }) => candidate)
}
