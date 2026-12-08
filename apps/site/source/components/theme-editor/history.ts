import type { Theme } from '@dotm4x/ui-themes/theme'

export interface History {
  past: readonly Theme[]
  present: Theme
  future: readonly Theme[]
  /** When the last change was made, so that a drag counts as one step. */
  at: number
}

export type HistoryAction =
  { type: 'change'; theme: Theme; at: number } | { type: 'redo' } | { type: 'undo' }

const together = 400
const kept = 100

export function startHistory(theme: Theme): History {
  return { past: [], present: theme, future: [], at: 0 }
}

export function historyReducer(history: History, action: HistoryAction): History {
  if (action.type === 'undo') {
    const previous = history.past.at(-1)

    return previous
      ? {
          past: history.past.slice(0, -1),
          present: previous,
          future: [history.present, ...history.future],
          at: 0,
        }
      : history
  }

  if (action.type === 'redo') {
    const [next, ...future] = history.future

    return next
      ? { past: [...history.past, history.present], present: next, future, at: 0 }
      : history
  }

  // Changes that follow each other closely, as while a slider is dragged, are one step.
  const joined = action.at - history.at < together && history.past.length > 0

  return {
    past: joined ? history.past : [...history.past, history.present].slice(-kept),
    present: action.theme,
    future: [],
    at: action.at,
  }
}
