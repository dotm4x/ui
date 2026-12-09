import type ts from 'typescript'

import { sitePath } from '#/site-path.ts'

type Data = ts.CompletionEntryData

/** A piece of the file to replace. */
export interface Change {
  from: number
  to: number
  insert: string
}

export type Question = { id: number; code: string } & (
  | { type: 'complete'; position: number }
  | { type: 'hover'; position: number }
  | { type: 'check' }
  | { type: 'import'; position: number; name: string; from: string; data?: Data | undefined }
)

/** A question before it is numbered, one shape at a time. */
type Asked = Question extends infer One ? (One extends Question ? Omit<One, 'id'> : never) : never

export interface Completion {
  label: string
  kind: string
  sort: string
  from?: string | undefined
  data?: Data | undefined
}

export interface Hover {
  start: number
  end: number
  signature: string
  docs: string
}

export interface Problem {
  start: number
  end: number
  message: string
}

export interface Answer {
  id: number
  result: Change[] | Completion[] | Hover | Problem[] | undefined
}

export interface Types {
  complete: (code: string, position: number) => Promise<Completion[] | undefined>
  hover: (code: string, position: number) => Promise<Hover | undefined>
  check: (code: string) => Promise<Problem[] | undefined>
  imports: (code: string, position: number, entry: Completion) => Promise<Change[] | undefined>
  close: () => void
}

/** Where the worker reads the declarations from. */
const typesAddress = () => sitePath('/playground/types.json')

/** Starts TypeScript in a worker of its own. */
export function startTypes(): Types {
  const worker = new Worker(new URL('./types.worker.ts', import.meta.url), { type: 'module' })
  const waiting = new Map<number, (result: Answer['result']) => void>()
  let last = 0
  worker.postMessage({ type: 'load', address: new URL(typesAddress(), window.location.href).href })

  worker.addEventListener('message', ({ data }: MessageEvent<Answer>) => {
    waiting.get(data.id)?.(data.result)
    waiting.delete(data.id)
  })

  const ask = <Result extends Answer['result']>(question: Asked) =>
    new Promise<Result>((resolve) => {
      last += 1
      waiting.set(last, resolve as (result: Answer['result']) => void)
      worker.postMessage({ ...question, id: last })
    })

  return {
    complete: (code, position) => ask({ type: 'complete', code, position }),
    hover: (code, position) => ask({ type: 'hover', code, position }),
    check: (code) => ask({ type: 'check', code }),
    imports: (code, position, { label, from, data }) =>
      ask({ type: 'import', code, position, name: label, from: from ?? '', data }),
    close: () => {
      worker.terminate()
    },
  }
}
