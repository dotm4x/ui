import { autocompletion, type CompletionContext } from '@codemirror/autocomplete'
import { linter } from '@codemirror/lint'
import type { Extension } from '@codemirror/state'
import { type EditorView, hoverTooltip } from '@codemirror/view'

import type { Types } from './types-client.ts'

// What TypeScript calls things, in the words the completion list draws icons for.
const kinds: { [kind: string]: string } = {
  const: 'constant',
  let: 'variable',
  var: 'variable',
  function: 'function',
  'local function': 'function',
  method: 'method',
  property: 'property',
  JSX: 'property',
  class: 'class',
  interface: 'interface',
  type: 'type',
  alias: 'type',
  module: 'namespace',
  keyword: 'keyword',
  string: 'text',
}

/** Completions, what a name is on hover, and the errors, as TypeScript sees the file. */
export function assist(types: Types): Extension {
  const complete = async (context: CompletionContext) => {
    const word = context.matchBefore(/[\w$-]*/)
    const before = context.state.sliceDoc(Math.max(0, context.pos - 1), context.pos)

    // On its own after a letter, a dot, a tag, a quote, or a space inside a tag.
    if (!context.explicit && !word?.text && !['.', '<', "'", '"', ' ', '{'].includes(before)) {
      return null
    }

    const found = await types.complete(context.state.doc.toString(), context.pos)

    return found && found.length > 0
      ? {
          from: word?.from ?? context.pos,
          options: found.map((entry) => ({
            label: entry.label,
            type: kinds[entry.kind] ?? 'variable',
            ...(entry.from
              ? {
                  detail: entry.from,
                  // Taking it also writes the import it needs.
                  apply: (view: EditorView, _taken: unknown, from: number, to: number) => {
                    const code = view.state.doc.toString()
                    const put = async () => {
                      const imports = (await types.imports(code, to, entry)) ?? []

                      view.dispatch({
                        changes: [...imports, { from, to, insert: entry.label }],
                        userEvent: 'input.complete',
                      })
                    }

                    put().catch(() => undefined)
                  },
                }
              : {}),
            // What is already in reach comes before what would need an import.
            boost: entry.from ? -1 : 0,
          })),
        }
      : null
  }

  return [
    autocompletion({ override: [complete] }),
    hoverTooltip(async (view, position) => {
      const info = await types.hover(view.state.doc.toString(), position)

      if (!info) {
        return null
      }

      return {
        pos: info.start,
        end: info.end,
        above: true,
        create: () => {
          const dom = document.createElement('div')
          dom.className = 'playground__hover'
          dom.appendChild(document.createElement('code')).textContent = info.signature

          if (info.docs) {
            dom.appendChild(document.createElement('p')).textContent = info.docs
          }

          return { dom }
        },
      }
    }),
    linter(
      async (view) => {
        const length = view.state.doc.length
        const problems = await types.check(view.state.doc.toString())

        return (problems ?? []).map((problem) => ({
          from: Math.min(problem.start, length),
          to: Math.min(problem.end, length),
          severity: 'error' as const,
          message: problem.message,
        }))
      },
      { delay: 600 },
    ),
  ]
}
