'use client'

import {
  createContext,
  type ReactElement,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

import { modeStorageKey } from './mode-script.ts'
import { useSystemDark } from './system-mode.ts'

/** What the visitor chose. `system` follows the operating system. */
export type ModePreference = 'light' | 'dark' | 'system'

/** The color mode that applies. */
export type ResolvedMode = 'light' | 'dark'

export interface ModeContext {
  preference: ModePreference
  resolved: ResolvedMode
  setPreference: (preference: ModePreference) => void
}

const modeContext = createContext<ModeContext | null>(null)

function isPreference(value: unknown): value is ModePreference {
  return value === 'light' || value === 'dark' || value === 'system'
}

function resolveMode(preference: ModePreference, systemDark: boolean): ResolvedMode {
  if (preference !== 'system') {
    return preference
  }

  return systemDark ? 'dark' : 'light'
}

function readStoredPreference(): ModePreference {
  try {
    const stored = window.localStorage.getItem(modeStorageKey)

    return isPreference(stored) ? stored : 'system'
  } catch {
    return 'system'
  }
}

/** Keeps the mode preference, remembers it, and applies it as `data-mode` on the root element. */
export function ModeProvider({ children }: { children: ReactNode }): ReactElement {
  // The page is rendered once for everyone, so the stored choice is read after it hydrates. An
  // inline script in the document head applies it before the first paint.
  const [preference, setStoredPreference] = useState<ModePreference>('system')
  const [ready, setReady] = useState(false)
  const systemDark = useSystemDark()
  const resolved = resolveMode(preference, systemDark)

  useEffect(() => {
    setStoredPreference(readStoredPreference())
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready) {
      document.documentElement.dataset.mode = resolved
    }
  }, [ready, resolved])

  const setPreference = useCallback((next: ModePreference) => {
    setStoredPreference(next)

    try {
      window.localStorage.setItem(modeStorageKey, next)
    } catch {
      return
    }
  }, [])

  const value = useMemo(
    () => ({ preference, resolved, setPreference }),
    [preference, resolved, setPreference],
  )

  return <modeContext.Provider value={value}>{children}</modeContext.Provider>
}

/** Reads the mode and changes it. Must be used inside `ModeProvider`. */
export function useMode(): ModeContext {
  const context = useContext(modeContext)

  if (!context) {
    throw new Error('useMode must be used inside ModeProvider.')
  }

  return context
}
