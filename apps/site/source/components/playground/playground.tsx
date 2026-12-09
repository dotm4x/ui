'use client'

import {
  Button,
  Monitor,
  Moon,
  Redo,
  Resizable,
  SegmentedControl,
  Smartphone,
  Sun,
  Tablet,
  Tabs,
  Tooltip,
  TooltipGroup,
  Undo,
} from '@dotm4x/ui'
import { googleFontUrls } from '@dotm4x/ui-themes/google-fonts'
import {
  decodeTheme,
  emptyTheme,
  encodeTheme,
  isColorToken,
  type Mode,
  type Theme,
  toCss,
} from '@dotm4x/ui-themes/theme'
import {
  type ReactElement,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react'

import { useMode } from '#/components/mode/index.ts'
import { useNarrow } from '#/components/site-header/use-narrow.ts'
import type { Token } from '#/components/token-reference/tokens.ts'

import { CodeEditor } from './editor/code-editor.tsx'
import { Preview, type PreviewHandle, type Screen, screens } from './preview.tsx'
import { ExportSheet } from './project/export-sheet.tsx'
import { ImportDialog } from './project/import-dialog.tsx'
import type { ScreenSource } from './screen-sources.ts'
import { unpackCode } from './share.ts'
import { historyReducer, startHistory, type Work } from './theme/history.ts'
import { Inspector } from './theme/inspector.tsx'
import { useGoogleFonts } from './theme/use-google-fonts.ts'
import { type Preview as Shown, ViewPicker } from './theme/view-picker.tsx'

import './theme/theme-editor.css'
import './playground.css'

const stored = 'm4x-playground'
const icons = { fill: undefined, mobile: Smartphone, tablet: Tablet, desktop: Monitor }

/** What the address brings, and what was left here the last time. */
async function restore(): Promise<{
  /** The address brought a theme alone, so that is what was wanted. */
  themed: boolean
  saved?: Work | undefined
  linked?: Work | undefined
  theme?: Theme | undefined
}> {
  const address = new URLSearchParams(window.location.hash.slice(1))
  let saved: Partial<Work> & { theme?: string } = {}

  try {
    saved = JSON.parse(window.localStorage.getItem(stored) ?? '{}') as typeof saved
  } catch {
    // A private window keeps nothing.
  }

  const packed = address.get('code')
  const named = address.get('theme') ?? saved.theme
  const code = packed ? await unpackCode(packed) : undefined

  return {
    saved:
      saved.code === undefined
        ? undefined
        : { code: saved.code, css: saved.css ?? '', scene: saved.scene ?? 'code' },
    // An address with code brings its own styles, or none.
    linked:
      code === undefined
        ? undefined
        : { code, css: (await unpackCode(address.get('css') ?? '')) ?? '', scene: 'code' },
    theme: named ? decodeTheme(named) : undefined,
    themed: !packed && address.has('theme'),
  }
}

/** Code and a theme on one side, what they make on the other. */
export function Playground({
  screens: sources,
  tokens,
}: {
  /** The code of each preview screen. */
  screens: { [view: string]: ScreenSource }
  tokens: readonly Token[]
}): ReactElement {
  const [history, dispatch] = useReducer(historyReducer, sources, (all) =>
    startHistory({
      theme: emptyTheme,
      work: { code: all.auth?.code ?? '', css: all.auth?.css ?? '', scene: 'auth' },
    }),
  )
  const { theme, work } = history.present
  const { resolved } = useMode()
  const [chosenMode, setChosenMode] = useState<Mode>()
  const mode = chosenMode ?? resolved
  const [screen, setScreen] = useState<Screen>('fill')
  const [tab, setTab] = useState<string>('code')
  const [run, setRun] = useState(work.code)
  const [runCss, setRunCss] = useState(work.css)
  const started = useRef(false)
  const restored = useRef(false)
  const preview = useRef<PreviewHandle>(null)
  const narrow = useNarrow()
  const view = work.scene as Shown

  const undo = () => {
    dispatch({ type: 'undo' })
  }

  const redo = () => {
    dispatch({ type: 'redo' })
  }

  /** What an import brings replaces that file, as one step to go back from. */
  const write = (next: { code?: string; css?: string }) => {
    const scene = next.code === undefined ? work.scene : 'code'
    dispatch({ type: 'change', next: { work: { ...work, ...next, scene } }, at: Date.now() })
  }

  /** Puts a template in the editors, as one step to go back from. */
  const take = (scene: string) => {
    const source = sources[scene]

    if (source) {
      dispatch({ type: 'change', next: { work: { ...source, scene } }, at: Date.now() })
    }
  }

  const [computed, setComputed] = useState<{ [token: string]: string }>({})
  const names = useMemo(() => tokens.map(({ name }) => name), [tokens])
  const onComputed = useCallback((values: { [token: string]: string }) => {
    setComputed(values)
  }, [])

  useGoogleFonts(theme.shared)

  const change = (next: Theme) => {
    dispatch({ type: 'change', next: { theme: next }, at: Date.now() })
  }

  useEffect(() => {
    // Development runs effects twice, and each run would add its own steps.
    if (started.current) {
      return
    }

    started.current = true

    const bring = async () => {
      const found = await restore()

      if (found.theme) {
        dispatch({ type: 'change', next: { theme: found.theme }, at: 0 })
      }

      if (found.saved) {
        dispatch({ type: 'write', work: found.saved })
      }

      // What an address brings is a step: undo returns to what was here.
      if (found.linked) {
        dispatch({ type: 'change', next: { work: found.linked }, at: 0 })
      }

      // An address with a theme alone is about the theme: its tab, on the screens made for it.
      if (found.themed) {
        setTab('theme')

        if (sources.cards) {
          const next = { work: { ...sources.cards, scene: 'cards' } }
          dispatch({ type: 'change', next, at: 0 })
        }
      }

      // Read once: reloading must not undo what was changed since.
      window.history.replaceState(null, '', window.location.pathname)
      restored.current = true
    }

    // Nothing to bring back is no error: the template stays.
    bring().catch(() => undefined)
  }, [sources])

  // Ctrl Z away from the editors and the fields, which have their own.
  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      const target = event.target instanceof Element ? event.target : undefined

      if (
        !(event.ctrlKey || event.metaKey) ||
        (key !== 'z' && key !== 'y') ||
        event.defaultPrevented ||
        target?.closest('input, textarea, [contenteditable]')
      ) {
        return
      }

      event.preventDefault()
      dispatch({ type: key === 'y' || event.shiftKey ? 'redo' : 'undo' })
    }

    window.addEventListener('keydown', press)

    return () => {
      window.removeEventListener('keydown', press)
    }
  }, [])

  // Compiling waits for a pause in the typing.
  useEffect(() => {
    const wait = setTimeout(() => {
      setRun(work.code)
      setRunCss(work.css)

      if (restored.current) {
        try {
          window.localStorage.setItem(
            stored,
            JSON.stringify({ ...work, theme: encodeTheme(theme) }),
          )
        } catch {
          // The work still lives until the window closes.
        }
      }
    }, 400)

    return () => {
      clearTimeout(wait)
    }
  }, [work, theme])

  const message = useMemo(
    () => ({
      type: 'run' as const,
      code: run,
      css: toCss(theme),
      styles: runCss,
      theme: theme.name,
      mode,
      scene: view,
      board: screen === 'fill',
      tokens: names,
      fonts: googleFontUrls(theme.shared),
    }),
    [run, runCss, theme, mode, view, screen, names],
  )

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

  const result = (
    <Preview handle={preview} message={message} screen={screen} onComputed={onComputed} />
  )

  const inspector = (
    <Inspector
      computed={computed}
      mode={mode}
      theme={theme}
      tokens={tokens}
      valueOf={valueOf}
      onChange={change}
      onPreview={(values) => {
        preview.current?.paint(values)
      }}
      onSet={set}
    />
  )

  const side = (
    <div className="playground__column">
      <Tabs
        className="playground__tabs"
        value={tab}
        onValueChange={(next) => {
          if (next) {
            setTab(next)
          }
        }}
      >
        <Tabs.List aria-label="What to edit">
          <Tabs.Trigger value="code">Code</Tabs.Trigger>
          <Tabs.Trigger value="css">Styles</Tabs.Trigger>
          <Tabs.Trigger value="theme">Theme</Tabs.Trigger>
        </Tabs.List>
        {/* The editors stay while another is shown: the undo of each would be lost with them. */}
        <Tabs.Content className="playground__editor" value="code">
          <CodeEditor
            value={work.code}
            onChange={(value) => {
              dispatch({ type: 'write', work: { code: value } })
            }}
            onRedo={redo}
            onUndo={undo}
          />
        </Tabs.Content>
        <Tabs.Content className="playground__editor" value="css">
          <CodeEditor
            language="css"
            value={work.css}
            onChange={(value) => {
              dispatch({ type: 'write', work: { css: value } })
            }}
            onRedo={redo}
            onUndo={undo}
          />
        </Tabs.Content>
        <Tabs.Content className="playground__editor" value="theme">
          {inspector}
        </Tabs.Content>
      </Tabs>
    </div>
  )

  return (
    <div className="playground">
      <TooltipGroup>
        <div className="playground__bar">
          <div className="playground__view">
            <ViewPicker
              mode={mode}
              style={{ ...theme.shared, ...theme[mode] }}
              value={view}
              onChange={take}
            />
            <SegmentedControl
              aria-label="Screen size"
              size="small"
              value={screen}
              onValueChange={(value) => {
                setScreen(value)
              }}
            >
              {(Object.keys(screens) as Screen[]).map((key) => {
                const Icon = icons[key]

                return (
                  <SegmentedControl.Item
                    key={key}
                    value={key}
                    aria-label={screens[key].label}
                    icon={Icon ? <Icon aria-hidden="true" /> : undefined}
                  >
                    {Icon ? undefined : screens[key].label}
                  </SegmentedControl.Item>
                )
              })}
            </SegmentedControl>
            <SegmentedControl
              aria-label="Mode"
              size="small"
              value={mode}
              onValueChange={(next) => {
                setChosenMode(next)
              }}
            >
              <SegmentedControl.Item
                aria-label="Light"
                icon={<Sun aria-hidden="true" />}
                value="light"
              />
              <SegmentedControl.Item
                aria-label="Dark"
                icon={<Moon aria-hidden="true" />}
                value="dark"
              />
            </SegmentedControl>
          </div>

          <div className="playground__actions">
            <Tooltip content="Undo">
              <Button
                aria-label="Undo"
                disabled={history.past.length === 0}
                size="icon"
                variant="ghost"
                onClick={() => {
                  dispatch({ type: 'undo' })
                }}
              >
                <Undo />
              </Button>
            </Tooltip>
            <Tooltip content="Redo">
              <Button
                aria-label="Redo"
                disabled={history.future.length === 0}
                size="icon"
                variant="ghost"
                onClick={() => {
                  dispatch({ type: 'redo' })
                }}
              >
                <Redo />
              </Button>
            </Tooltip>
            <ImportDialog
              onCode={(code) => {
                write({ code })
              }}
              onStyles={(css) => {
                write({ css })
              }}
              onTheme={change}
            />
            <ExportSheet code={work.code} css={work.css} theme={theme} onChange={change} />
          </div>
        </div>
      </TooltipGroup>

      {narrow ? (
        <div className="playground__stacked">
          {result}
          {side}
        </div>
      ) : (
        <Resizable className="playground__body">
          <Resizable.Panel defaultSize="440px" maxSize="85%" minSize="320px">
            {side}
          </Resizable.Panel>
          <Resizable.Handle aria-label="Resize the controls" />
          <Resizable.Panel>{result}</Resizable.Panel>
        </Resizable>
      )}
    </div>
  )
}
