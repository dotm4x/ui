// TypeScript, answering for the one file of the playground. It runs aside, so typing stays smooth.
import ts from 'typescript'

import type { Answer, Question } from './types-client.ts'

const file = '/main.tsx'
let code = ''
let version = 0
let service: ts.LanguageService | undefined

function start(files: { [path: string]: string }): ts.LanguageService {
  const all = new Map(Object.entries(files))
  const options: ts.CompilerOptions = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    lib: ['lib.es2022.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
    types: [],
    skipLibCheck: true,
    strict: true,
    allowImportingTsExtensions: true,
  }
  // The libraries of the language come under the typescript package.
  const library = '/node_modules/typescript/lib/'
  const read = (path: string) => (path === file ? code : all.get(path))
  const exists = (path: string) => path === file || all.has(path)

  return ts.createLanguageService({
    getScriptFileNames: () => [file],
    getScriptVersion: (path) => (path === file ? String(version) : '1'),
    getScriptSnapshot: (path) => {
      const text = read(path)

      return text === undefined ? undefined : ts.ScriptSnapshot.fromString(text)
    },
    getCurrentDirectory: () => '/',
    getCompilationSettings: () => options,
    getDefaultLibFileName: (chosen) => `${library}${ts.getDefaultLibFileName(chosen)}`,
    fileExists: exists,
    readFile: read,
    directoryExists: (path) => {
      const folder = `${path.replace(/\/$/, '')}/`

      return folder === '/' || [...all.keys()].some((name) => name.startsWith(folder))
    },
  })
}

/** Whether the letters typed appear in the name, in that order. */
function matches(name: string, typed: string): boolean {
  const lower = name.toLowerCase()
  let from = 0

  return typed
    .toLowerCase()
    .split('')
    .every((letter) => {
      from = lower.indexOf(letter, from) + 1

      return from > 0
    })
}

const message = (text: string | ts.DiagnosticMessageChain) =>
  ts.flattenDiagnosticMessageText(text, '\n')

function answer(question: Question): Answer['result'] {
  if (!service) {
    return undefined
  }

  if (question.code !== code) {
    code = question.code
    version += 1
  }

  if (question.type === 'complete') {
    const found = service.getCompletionsAtPosition(file, question.position, {
      includeCompletionsForModuleExports: true,
    })

    // Every export of every package is a candidate, so the cut comes after what is typed.
    const typed = /[\w$]*$/.exec(code.slice(0, question.position))?.[0] ?? ''

    return found?.entries
      .filter((entry) => matches(entry.name, typed))
      .slice(0, 400)
      .map((entry) => ({
        label: entry.name,
        kind: entry.kind,
        sort: entry.sortText,
        from: entry.source,
        data: entry.data,
      }))
  }

  // What taking a completion from another package also needs: its import.
  if (question.type === 'import') {
    const details = service.getCompletionEntryDetails(
      file,
      question.position,
      question.name,
      {},
      question.from,
      {},
      question.data,
    )

    return details?.codeActions?.[0]?.changes
      .flatMap((change) => change.textChanges)
      .map(({ span, newText }) => ({
        from: span.start,
        to: span.start + span.length,
        insert: newText,
      }))
  }

  if (question.type === 'hover') {
    const info = service.getQuickInfoAtPosition(file, question.position)

    return info
      ? {
          start: info.textSpan.start,
          end: info.textSpan.start + info.textSpan.length,
          signature: ts.displayPartsToString(info.displayParts),
          docs: ts.displayPartsToString(info.documentation),
        }
      : undefined
  }

  return [...service.getSyntacticDiagnostics(file), ...service.getSemanticDiagnostics(file)].map(
    (found) => ({
      start: found.start ?? 0,
      end: (found.start ?? 0) + (found.length ?? 0),
      message: message(found.messageText),
    }),
  )
}

// The first message says where the declarations are; the questions wait for them.
let ready: Promise<void> | undefined

async function load(address: string): Promise<void> {
  const response = await fetch(address)
  service = start((await response.json()) as { [path: string]: string })
}

async function reply(question: Question): Promise<void> {
  await ready
  self.postMessage({ id: question.id, result: answer(question) } satisfies Answer)
}

self.addEventListener(
  'message',
  (event: MessageEvent<Question | { type: 'load'; address: string }>) => {
    if (event.data.type === 'load') {
      ready = load(event.data.address)
    } else {
      // Without the declarations the editor still edits; it just has nothing to add.
      reply(event.data).catch(() => undefined)
    }
  },
)
