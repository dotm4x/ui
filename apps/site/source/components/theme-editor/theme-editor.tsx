'use client'

import { presets, shuffled } from '@frontier/themes/options'
import {
  decodeTheme,
  emptyTheme,
  encodeTheme,
  isColorToken,
  type Mode,
  type Theme,
} from '@frontier/themes/theme'
import {
  Button,
  Dice,
  InfiniteCanvas,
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

import type { Token } from '#/components/token-reference/tokens.ts'

import { Canvas, type View } from './canvas.tsx'
import { ContrastBadge } from './contrast-badge.tsx'
import { ExportSheet } from './export-sheet.tsx'
import { historyReducer, startHistory } from './history.ts'
import { ImportDialog } from './import-dialog.tsx'
import { Panel } from './panel.tsx'
import { useGoogleFonts } from './use-google-fonts.ts'
import { useSmoothChange } from './use-smooth-change.ts'
import { ViewPicker } from './view-picker.tsx'

import './theme-editor.css'

const storageKey = 'frontier-theme-editor'

const narrowQuery = '(max-width: 60rem)'

/** How long the theme has to stay still before its variables are read back. */
const settle = 150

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

/**
 * The themes to open with, oldest first: the saved one, then the one the address holds. So a shared
 * or catalogue theme leaves the visitor's own one step back.
 */
function restore(): readonly Theme[] {
  const shared = /#theme=(.+)$/.exec(window.location.hash)?.[1]
  let saved: string | null = null

  try {
    saved = window.localStorage.getItem(storageKey)
  } catch {
    // A private window keeps nothing.
  }

  if (shared) {
    // Read once: reloading must not undo what was changed since.
    window.history.replaceState(null, '', window.location.pathname)
  }

  return [saved, shared]
    .map((text) => (text ? decodeTheme(text) : undefined))
    .filter(Boolean) as Theme[]
}

/** Builds a theme, shows it on real components, and writes its stylesheet. */
/** A minified stylesheet writes `360ms` as `.36s`; the editor's sliders count in milliseconds. */
function asWritten(name: string, value: string): string {
  return name.includes('duration') && /\ds$/.test(value) && !value.endsWith('ms')
    ? `${String(Number.parseFloat(value) * 1000)}ms`
    : value
}

export function ThemeEditor({ tokens }: { tokens: readonly Token[] }): ReactElement {
  const [history, dispatch] = useReducer(historyReducer, emptyTheme, startHistory)
  const theme = history.present
  const [mode, setMode] = useState<Mode>('light')
  const [view, setView] = useState<View>('cards')
  const [computed, setComputed] = useState<{ [token: string]: string }>({})
  const stage = useRef<HTMLDivElement>(null)
  const restored = useRef(false)
  const narrow = useNarrow()

  const smooth = useSmoothChange(stage)
  useGoogleFonts(theme.shared)

  const change = (next: Theme) => {
    smooth()
    dispatch({ type: 'change', theme: next, at: Date.now() })
  }

  useEffect(() => {
    // Times far apart, so the history keeps each as a step of its own.
    restore().forEach((found, index) => {
      dispatch({ type: 'change', theme: found, at: index * 1000 })
    })

    restored.current = true
  }, [])

  // What the preview shows now, variables resolved, for the fields and the contrast. Reading
  // them and rendering the answers is slow, so it waits for a drag to pause.
  useEffect(() => {
    const read = setTimeout(() => {
      if (stage.current) {
        const style = getComputedStyle(stage.current)
        setComputed(
          Object.fromEntries(
            tokens.map(({ name }) => [name, asWritten(name, style.getPropertyValue(name).trim())]),
          ),
        )
      }

      if (restored.current) {
        try {
          window.localStorage.setItem(storageKey, encodeTheme(theme))
        } catch {
          // A private window keeps nothing; the theme still works until it closes.
        }
      }
    }, settle)

    return () => {
      clearTimeout(read)
    }
  }, [mode, narrow, theme, tokens])

  const set = (token: string, value: string | undefined) => {
    const key = isColorToken(token) ? mode : 'shared'
    const others = Object.entries(theme[key]).filter(([name]) => name !== token)
    const values =
      value === undefined ? Object.fromEntries(others) : { ...theme[key], [token]: value }

    change({ ...theme, [key]: values })
  }

  // Straight to the DOM, so a drag does not wait for the whole editor to render.
  const paint = (values: { [token: string]: string }) => {
    for (const [token, value] of Object.entries(values)) {
      stage.current?.style.setProperty(token, value)
    }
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
    <ScrollArea className="theme-editor__panel" scrollbar="vertical">
      <div className="theme-editor__panel-body">
        <Panel
          mode={mode}
          theme={theme}
          tokens={tokens}
          valueOf={valueOf}
          onChange={change}
          onPreview={paint}
          onSet={set}
        />
      </div>
    </ScrollArea>
  )

  // The canvas is part of the tool: only its paper and the screens on it take the theme.
  const preview = (
    <div className="theme-editor__canvas">
      {/* Keyed by the view, so each one starts fitted. */}
      <InfiniteCanvas key={view} aria-label="Preview canvas" fitOnMount>
        {/* The paper and its dots take the theme; the controls stay part of the tool. */}
        <InfiniteCanvas.Background
          className="theme-editor__paper"
          data-mode={mode}
          data-theme="frontier"
          style={{ ...theme.shared, ...theme[mode] }}
        />
        <InfiniteCanvas.Content className="theme-editor__board">
          <div
            ref={stage}
            className="theme-editor__stage theme-editor__frame"
            data-mode={mode}
            data-theme="frontier"
            style={{ ...theme.shared, ...theme[mode] }}
          >
            <Canvas view={view} />
          </div>
        </InfiniteCanvas.Content>
        <InfiniteCanvas.Controls />
      </InfiniteCanvas>
    </div>
  )

  return (
    <div className="theme-editor">
      <div className="theme-editor__bar">
        <Toolbar aria-label="Theme" className="theme-editor__toolbar">
          <Select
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
          </Select>
          {icon('Random', <Dice />, () => {
            change(shuffled('mine', Math.random))
          })}
          {icon(
            'Undo',
            <Undo />,
            () => {
              smooth()
              dispatch({ type: 'undo' })
            },
            history.past.length === 0,
          )}
          {icon(
            'Redo',
            <Redo />,
            () => {
              smooth()
              dispatch({ type: 'redo' })
            },
            history.future.length === 0,
          )}
          {icon('Start over', <RotateCcw />, () => {
            change(emptyTheme)
            window.history.replaceState(null, '', window.location.pathname)
          })}
        </Toolbar>
        <ViewPicker
          mode={mode}
          style={{ ...theme.shared, ...theme[mode] }}
          value={view}
          onChange={setView}
        />
        <div className="theme-editor__actions">
          <SegmentedControl
            aria-label="Mode"
            size="small"
            value={mode}
            onValueChange={(next) => {
              setMode(next)
            }}
          >
            {[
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
            ].map(({ label, ...option }) => (
              <SegmentedControl.Item key={option.value} {...option}>
                {label}
              </SegmentedControl.Item>
            ))}
          </SegmentedControl>
          <ContrastBadge computed={computed} />
          <ImportDialog onChange={change} />
          <ExportSheet theme={theme} onChange={change} />
        </div>
      </div>

      {narrow ? (
        <div className="theme-editor__stacked">
          {preview}
          {controls}
        </div>
      ) : (
        <Resizable className="theme-editor__split">
          <Resizable.Panel defaultSize="400px" maxSize="560px" minSize="320px">
            {controls}
          </Resizable.Panel>
          <Resizable.Handle aria-label="Resize the controls" />
          <Resizable.Panel>
            <div className="theme-editor__view">{preview}</div>
          </Resizable.Panel>
        </Resizable>
      )}
    </div>
  )
}
