'use client'

import {
  Button,
  Dice,
  Moon,
  Redo,
  Resizable,
  RotateCcw,
  ScrollArea,
  SegmentedControl,
  Select,
  Sun,
  Toolbar,
  Tooltip,
  Undo,
} from '@rayscale/frontier'
import {
  type ReactElement,
  useEffect,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

import type { TToken } from '#/components/token-reference/tokens.js'

import { Canvas, type TView } from './canvas.js'
import { ContrastBadge } from './contrast-badge.js'
import { ExportSheet } from './export-sheet.js'
import { historyReducer, startHistory } from './history.js'
import { presets, shuffled } from './options.js'
import { Panel } from './panel.js'
import {
  decodeTheme,
  emptyTheme,
  encodeTheme,
  isColorToken,
  type TMode,
  type TTheme,
} from './theme.js'
import { Variables } from './variables.js'

import './theme-editor.css'

const storageKey = 'frontier-theme-editor'

const narrowQuery = '(max-width: 60rem)'

function useNarrow(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(narrowQuery)
      query.addEventListener('change', onChange)

      return () => {
        query.removeEventListener('change', onChange)
      }
    },
    () => window.matchMedia(narrowQuery).matches,
    () => false,
  )
}

/** Reads a shared or saved theme, and nothing where the browser keeps none. */
function restore(): TTheme | undefined {
  const shared = /#theme=(.+)$/.exec(window.location.hash)?.[1]

  if (shared) {
    return decodeTheme(shared)
  }

  try {
    const saved = window.localStorage.getItem(storageKey)

    return saved === null ? undefined : decodeTheme(saved)
  } catch {
    return undefined
  }
}

/** Builds a theme, shows it on real components, and writes its stylesheet. */
export function ThemeEditor({ tokens }: { tokens: readonly TToken[] }): ReactElement {
  const [history, dispatch] = useReducer(historyReducer, emptyTheme, startHistory)
  const theme = history.present
  const [mode, setMode] = useState<TMode>('light')
  const [view, setView] = useState<TView>('components')
  const [computed, setComputed] = useState<{ [token: string]: string }>({})
  const stage = useRef<HTMLDivElement>(null)
  const restored = useRef(false)
  const narrow = useNarrow()

  const change = (next: TTheme) => {
    dispatch({ type: 'change', theme: next, at: Date.now() })
  }

  useEffect(() => {
    const found = restore()

    if (found) {
      dispatch({ type: 'change', theme: found, at: Date.now() })
    }

    restored.current = true
  }, [])

  // What the preview shows now, variables resolved, for the fields and the contrast.
  useEffect(() => {
    if (stage.current) {
      const style = getComputedStyle(stage.current)
      setComputed(
        Object.fromEntries(tokens.map(({ name }) => [name, style.getPropertyValue(name).trim()])),
      )
    }

    if (restored.current) {
      try {
        window.localStorage.setItem(storageKey, encodeTheme(theme))
      } catch {
        // A private window keeps nothing; the theme still works until it closes.
      }
    }
  }, [mode, narrow, theme, tokens])

  const set = (token: string, value: string | undefined) => {
    const key = isColorToken(token) ? mode : 'shared'
    const others = Object.entries(theme[key]).filter(([name]) => name !== token)
    const values =
      value === undefined ? Object.fromEntries(others) : { ...theme[key], [token]: value }

    change({ ...theme, [key]: values })
  }

  const valueOf = (token: string) =>
    // An unread token computes to '', so the first non-empty value wins.
    [computed[token], tokens.find(({ name }) => name === token)?.value].find(Boolean) ?? ''

  const icon = (label: string, children: ReactElement, act: () => void, disabled = false) => (
    <Tooltip content={label}>
      <Toolbar.Button
        aria-label={label}
        disabled={disabled}
        render={<Button size="icon-small" variant="ghost" />}
        onClick={act}
      >
        {children}
      </Toolbar.Button>
    </Tooltip>
  )

  const controls = (
    <ScrollArea className="theme-editor__panel">
      <div className="theme-editor__panel-body">
        <Panel theme={theme} onChange={change} />
        <section className="theme-editor__section">
          <h2>All variables</h2>
          <Variables mode={mode} theme={theme} tokens={tokens} valueOf={valueOf} onChange={set} />
        </section>
      </div>
    </ScrollArea>
  )

  const preview = (
    <div
      ref={stage}
      className="theme-editor__stage"
      data-mode={mode}
      data-theme="frontier"
      style={{ ...theme.shared, ...theme[mode] }}
    >
      <Canvas view={view} />
    </div>
  )

  return (
    <div className="theme-editor">
      <div className="theme-editor__bar">
        <Toolbar aria-label="Theme" className="theme-editor__toolbar">
          <Select.Root
            value={presets.some((preset) => preset.name === theme.name) ? theme.name : null}
            onValueChange={(name) => {
              const preset = presets.find((item) => item.name === name)

              if (preset) {
                change(preset)
              }
            }}
          >
            <Select.Trigger aria-label="Preset" className="theme-editor__preset">
              <Select.Value>{(value: string | null) => value ?? theme.name}</Select.Value>
              <Select.Icon />
            </Select.Trigger>
            <Select.Content>
              <Select.List>
                {presets.map((preset) => (
                  <Select.Item key={preset.name} value={preset.name}>
                    {preset.name}
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Content>
          </Select.Root>
          {icon('Random', <Dice />, () => {
            change(shuffled('mine', Math.random))
          })}
          {icon(
            'Undo',
            <Undo />,
            () => {
              dispatch({ type: 'undo' })
            },
            history.past.length === 0,
          )}
          {icon(
            'Redo',
            <Redo />,
            () => {
              dispatch({ type: 'redo' })
            },
            history.future.length === 0,
          )}
          {icon('Start over', <RotateCcw />, () => {
            change(emptyTheme)
            window.history.replaceState(null, '', window.location.pathname)
          })}
        </Toolbar>
        <SegmentedControl
          aria-label="Preview"
          options={[
            { label: 'Components', value: 'components' },
            { label: 'Dashboard', value: 'dashboard' },
            { label: 'Form', value: 'form' },
          ]}
          size="small"
          value={view}
          onChange={(next) => {
            setView(next)
          }}
        />
        <div className="theme-editor__actions">
          <SegmentedControl
            aria-label="Mode"
            options={[
              {
                label: (
                  <>
                    <Sun />
                    <span className="theme-editor__hidden">Light</span>
                  </>
                ),
                value: 'light',
              },
              {
                label: (
                  <>
                    <Moon />
                    <span className="theme-editor__hidden">Dark</span>
                  </>
                ),
                value: 'dark',
              },
            ]}
            size="small"
            value={mode}
            onChange={(next) => {
              setMode(next)
            }}
          />
          <ContrastBadge computed={computed} />
          <ExportSheet theme={theme} onChange={change} />
        </div>
      </div>

      {narrow ? (
        <div className="theme-editor__stacked">
          {preview}
          {controls}
        </div>
      ) : (
        <Resizable.Root className="theme-editor__split">
          <Resizable.Panel defaultSize="320px" maxSize="480px" minSize="280px">
            {controls}
          </Resizable.Panel>
          <Resizable.Handle aria-label="Resize the controls" />
          <Resizable.Panel>
            <ScrollArea className="theme-editor__view">{preview}</ScrollArea>
          </Resizable.Panel>
        </Resizable.Root>
      )}
    </div>
  )
}
