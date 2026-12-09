import type { Theme } from '@dotm4x/ui-themes/theme'

/** What is written, and the template it came from. */
export interface Work {
  code: string
  css: string
  scene: string
}

interface State {
  theme: Theme
  work: Work
}

/** The parts one change replaced, so that undoing it leaves the rest alone. */
type Step = Partial<State>

export interface History {
  past: readonly Step[]
  present: State
  future: readonly Step[]
  /** When the last change was made, so that a drag counts as one step. */
  at: number
}

export type HistoryAction =
  | { type: 'change'; next: Step; at: number }
  | { type: 'write'; work: Partial<Work> }
  | { type: 'redo' }
  | { type: 'undo' }

const together = 400
const kept = 100

export function startHistory(present: State): History {
  return { past: [], present, future: [], at: 0 }
}

/** What `state` holds of the parts that `step` replaces. */
const parts = (state: State, step: Step): Step => ({
  ...(step.theme && { theme: state.theme }),
  ...(step.work && { work: state.work }),
})

export function historyReducer(history: History, action: HistoryAction): History {
  const { past, present, future } = history

  if (action.type === 'undo') {
    const step = past.at(-1)

    return step
      ? {
          past: past.slice(0, -1),
          present: { ...present, ...step },
          future: [parts(present, step), ...future],
          at: 0,
        }
      : history
  }

  if (action.type === 'redo') {
    const [step, ...rest] = future

    return step
      ? {
          past: [...past, parts(present, step)],
          present: { ...present, ...step },
          future: rest,
          at: 0,
        }
      : history
  }

  if (action.type === 'write') {
    const work = { ...present.work, ...action.work }

    return { ...history, present: { ...present, work }, future: [] }
  }

  // Theme changes that follow each other closely, as while a slider is dragged, are one step.
  const last = past.at(-1)
  const joined = !action.next.work && !last?.work && !!last && action.at - history.at < together

  return {
    past: joined ? past : [...past, parts(present, action.next)].slice(-kept),
    present: { ...present, ...action.next },
    future: [],
    at: action.at,
  }
}
