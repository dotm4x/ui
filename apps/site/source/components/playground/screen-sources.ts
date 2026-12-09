import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import type { View } from './theme/view-list.ts'

// Where each screen is written, and the name it is exported by.
const screens: { [view in View]: [file: string, component: string] } = {
  cards: ['cards', 'Cards'],
  dashboard: ['dashboard', 'Dashboard'],
  pricing: ['pricing', 'Pricing'],
  projects: ['projects', 'Projects'],
  store: ['store', 'Store'],
  auth: ['account', 'SignIn'],
  settings: ['account', 'Settings'],
  typography: ['reference', 'Typography'],
  colors: ['reference', 'Colors'],
}

const folder = ['source', 'components', 'playground', 'theme', 'screens']
const imports = /^import (type )?\{([^}]*)\} from '([^']+)'\n/gm

const note = '// The screen-* classes it uses are written in the Styles tab.\n'

/**
 * A screen as one file that can be edited and run: what it takes from its neighbor is written into
 * it, the imports are joined, and the screen asked for is the default export.
 */
export function toSingleFile(screen: string, parts: string, component: string): string {
  const taken = new Map<string, Set<string>>()
  const uses = screen.includes("from './parts.tsx'")
  const bodies = [uses ? parts : '', screen].map((source) =>
    source
      .replaceAll(imports, (_line, type: string | undefined, names: string, from: string) => {
        if (from !== './parts.tsx') {
          const all = taken.get(from) ?? new Set<string>()

          for (const name of names.split(',').map((one) => one.trim())) {
            if (name) {
              all.add(type && !name.startsWith('type ') ? `type ${name}` : name)
            }
          }

          taken.set(from, all)
        }

        return ''
      })
      // A directive of the site, which means nothing in the middle of a file.
      .replaceAll(/^'use client'\n/gm, '')
      // Only the screen asked for is exported.
      .replaceAll(/^export (?=function|const)/gm, '')
      .trim(),
  )
  const head = [...taken]
    .map(([from, names]) => `import { ${[...names].sort().join(', ')} } from '${from}'`)
    .join('\n')

  return `${note}${head}\n\n${bodies.filter(Boolean).join('\n\n')}\n\nexport default ${component}\n`
}

/** A rule, or an at-rule with rules of its own. */
function blocks(css: string): { head: string; body: string }[] {
  const found: { head: string; body: string }[] = []
  let depth = 0
  let start = 0
  let open = 0

  for (let at = 0; at < css.length; at += 1) {
    if (css[at] === '{') {
      if (depth === 0) {
        open = at
      }

      depth += 1
    } else if (css[at] === '}') {
      depth -= 1

      if (depth === 0) {
        found.push({ head: css.slice(start, open).trim(), body: css.slice(open + 1, at) })
        start = at + 1
      }
    }
  }

  return found
}

/** The rules of a stylesheet for the classes a screen uses, kept in their at-rules. */
export function rulesFor(css: string, classes: ReadonlySet<string>): string {
  return blocks(css.replaceAll(/\/\*[\s\S]*?\*\//g, ''))
    .map(({ head, body }) => {
      if (head.startsWith('@')) {
        const inner = rulesFor(body, classes)

        return inner ? `${head} {\n${inner.replaceAll(/^(?=.)/gm, '  ')}\n}` : ''
      }

      const used = [...head.matchAll(/\.([a-z][\w-]*)/g)].some(([, name]) =>
        classes.has(name ?? ''),
      )
      const lines = body
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)

      return used ? `${head} {\n${lines.map((line) => `  ${line}`).join('\n')}\n}` : ''
    })
    .filter(Boolean)
    .join('\n\n')
}

export interface ScreenSource {
  code: string
  css: string
}

/** The code and the styles of every screen, read as the site is built. */
export async function readScreens(): Promise<{ [view in View]: ScreenSource }> {
  const read = (file: string) => readFile(join(process.cwd(), ...folder, `${file}.tsx`), 'utf8')
  const parts = await read('parts')
  const styles = await readFile(join(process.cwd(), ...folder, 'screens.css'), 'utf8')
  const entries = await Promise.all(
    Object.entries(screens).map(async ([view, [file, component]]) => {
      const code = toSingleFile(await read(file), parts, component)
      // The board puts the screen in a frame of its own, which is styled too.
      const classes = new Set(['screen-frame', ...(code.match(/screen[\w-]*/g) ?? [])])

      return [view, { code, css: `${rulesFor(styles, classes)}\n` }] as const
    }),
  )

  return Object.fromEntries(entries) as { [view in View]: ScreenSource }
}
