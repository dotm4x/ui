'use client'

import {
  Button,
  Check,
  Copy,
  Dice,
  Monitor,
  Moon,
  Redo,
  Resizable,
  RotateCcw,
  ScrollArea,
  SegmentedControl,
  Select,
  Share2,
  Smartphone,
  Sun,
  Tablet,
  Undo,
} from '@dotm4x/ui'
import { googleFontUrls } from '@dotm4x/ui-themes/google-fonts'
import { presets, shuffled } from '@dotm4x/ui-themes/options'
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
import { sitePath } from '#/site-path.ts'

import { CodeEditor } from './editor/code-editor.tsx'
import { Preview, type PreviewHandle, type Screen, screens } from './preview.tsx'
import type { ScreenSource } from './screen-sources.ts'
import { packCode, unpackCode } from './share.ts'
import { ContrastBadge } from './theme/contrast-badge.tsx'
import { ExportSheet } from './theme/export-sheet.tsx'
import { historyReducer, startHistory } from './theme/history.ts'
import { ImportDialog } from './theme/import-dialog.tsx'
import { Panel } from './theme/panel.tsx'
import { useGoogleFonts } from './theme/use-google-fonts.ts'
import { type Preview as Shown, ViewPicker } from './theme/view-picker.tsx'

import './theme/theme-editor.css'
import './playground.css'

const stored = 'm4x-playground'
const icons = { fill: undefined, mobile: Smartphone, tablet: Tablet, desktop: Monitor }

/** What the address brings, or else what was left here the last time. */
async function restore(): Promise<{
  /** The address brought a theme alone, so that is what was wanted. */
  themed: boolean
  code?: string | undefined
  css?: string | undefined
  theme?: Theme | undefined
}> {
  const address = new URLSearchParams(window.location.hash.slice(1))
  let saved: { code?: string; css?: string; theme?: string } = {}

  try {
    saved = JSON.parse(window.localStorage.getItem(stored) ?? '{}') as typeof saved
  } catch {
    // A private window keeps nothing.
  }

  const packed = address.get('code')
  const styled = address.get('css')
  const named = address.get('theme') ?? saved.theme

  return {
    code: packed ? await unpackCode(packed) : saved.code,
    // An address with code brings its own styles, or none.
    css: packed ? await unpackCode(styled ?? '') : saved.css,
    theme: named ? decodeTheme(named) : undefined,
    themed: !packed && address.has('theme'),
  }
}

/** A button that says it worked for a moment. */
function CopyAction({
  label,
  text,
  icon,
}: {
  label: string
  text: () => Promise<string> | string
  icon: ReactElement
}): ReactElement {
  const [done, setDone] = useState(false)

  return (
    <Button
      size="small"
      variant="outline"
      onClick={() => {
        void Promise.resolve(text())
          .then((value) => navigator.clipboard.writeText(value))
          .then(() => {
            setDone(true)
            setTimeout(() => {
              setDone(false)
            }, 1500)
          })
          // A browser may refuse the clipboard; the button then stays as it was.
          .catch(() => undefined)
      }}
    >
      {done ? <Check /> : icon}
      {label}
    </Button>
  )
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
  const [code, setCode] = useState<string>(sources.auth?.code ?? '')
  const [history, dispatch] = useReducer(historyReducer, emptyTheme, startHistory)
  const theme = history.present
  const { resolved } = useMode()
  const [chosenMode, setChosenMode] = useState<Mode>()
  const mode = chosenMode ?? resolved
  const [screen, setScreen] = useState<Screen>('fill')
  const [tab, setTab] = useState<string>('code')
  const [run, setRun] = useState(code)
  const [css, setCss] = useState('')
  const [runCss, setRunCss] = useState('')
  const restored = useRef(false)
  const preview = useRef<PreviewHandle>(null)
  const narrow = useNarrow()
  const [view, setView] = useState<Shown>('auth')
  // The editor shows what is previewed. Yours stays apart while a screen is looked at.
  const screenSource = view === 'code' ? undefined : sources[view]
  const shown = screenSource?.code ?? code
  const shownCss = screenSource?.css ?? css

  // Writing over a template makes it yours, code and styles.
  const write = (next: { code?: string; css?: string }) => {
    const written = { code: shown, css: shownCss, ...next }
    setCode(written.code)
    setCss(written.css)
    setView('code')
  }

  const [computed, setComputed] = useState<{ [token: string]: string }>({})
  const names = useMemo(() => tokens.map(({ name }) => name), [tokens])
  const onComputed = useCallback((values: { [token: string]: string }) => {
    setComputed(values)
  }, [])

  useGoogleFonts(theme.shared)

  const change = (next: Theme) => {
    dispatch({ type: 'change', theme: next, at: Date.now() })
  }

  useEffect(() => {
    const bring = async () => {
      const found = await restore()
      if (found.code !== undefined) {
        setCode(found.code)
        setView('code')
      }

      if (found.css !== undefined) {
        setCss(found.css)
      }

      if (found.theme) {
        dispatch({ type: 'change', theme: found.theme, at: 0 })
      }

      // An address with a theme alone is about the theme: its tab, on the screens made for it.
      if (found.themed) {
        setTab('theme')
        setView('cards')
      }

      // Read once: reloading must not undo what was changed since.
      window.history.replaceState(null, '', window.location.pathname)
      restored.current = true
    }

    // Nothing to bring back is no error: the template stays.
    bring().catch(() => undefined)
  }, [])

  // Compiling waits for a pause in the typing.
  useEffect(() => {
    const wait = setTimeout(() => {
      setRun(shown)
      setRunCss(shownCss)

      if (restored.current) {
        try {
          window.localStorage.setItem(
            stored,
            JSON.stringify({ code, css, theme: encodeTheme(theme) }),
          )
        } catch {
          // The work still lives until the window closes.
        }
      }
    }, 400)

    return () => {
      clearTimeout(wait)
    }
  }, [code, css, shown, shownCss, theme])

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

  const share = async () =>
    `${window.location.origin}${sitePath('/playground')}#code=${await packCode(shown)}&css=${await packCode(shownCss)}&theme=${encodeTheme(theme)}`

  const result = (
    <Preview handle={preview} message={message} screen={screen} onComputed={onComputed} />
  )

  const side = (
    <div className="playground__column">
      <SegmentedControl
        aria-label="What to edit"
        className="playground__switch"
        size="small"
        value={tab}
        onValueChange={setTab}
      >
        <SegmentedControl.Item value="code">Code</SegmentedControl.Item>
        <SegmentedControl.Item value="css">Styles</SegmentedControl.Item>
        <SegmentedControl.Item value="theme">Theme</SegmentedControl.Item>
      </SegmentedControl>
      {/* Kept while the theme is edited: its history would be lost with it. */}
      <div className="playground__editor" hidden={tab !== 'code'}>
        <CodeEditor
          value={shown}
          onChange={(value) => {
            write({ code: value })
          }}
        />
      </div>
      <div className="playground__editor" hidden={tab !== 'css'}>
        <CodeEditor
          language="css"
          value={shownCss}
          onChange={(value) => {
            write({ css: value })
          }}
        />
      </div>
      {tab === 'theme' && (
        <ScrollArea className="playground__panel" scrollbar="vertical">
          <div className="theme-editor__panel-body">
            <Select
              value={presets.some((preset) => preset.name === theme.name) ? theme.name : null}
              onValueChange={(name) => {
                const preset = presets.find((item) => item.name === name)

                if (preset) {
                  change(preset)
                }
              }}
            >
              <Select.Trigger aria-label="Preset">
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
            <Panel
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
          </div>
        </ScrollArea>
      )}
    </div>
  )

  return (
    <div className="playground">
      <div className="playground__bar">
        <div className="playground__view">
          <ViewPicker
            mode={mode}
            style={{ ...theme.shared, ...theme[mode] }}
            value={view}
            onChange={setView}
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
          <Button
            aria-label={mode === 'dark' ? 'Show in light' : 'Show in dark'}
            size="icon"
            variant="ghost"
            onClick={() => {
              setChosenMode(mode === 'dark' ? 'light' : 'dark')
            }}
          >
            {mode === 'dark' ? <Moon /> : <Sun />}
          </Button>
        </div>

        <div className="playground__actions">
          <Button
            aria-label="Undo the theme"
            disabled={history.past.length === 0}
            size="icon"
            variant="ghost"
            onClick={() => {
              dispatch({ type: 'undo' })
            }}
          >
            <Undo />
          </Button>
          <Button
            aria-label="Redo the theme"
            disabled={history.future.length === 0}
            size="icon"
            variant="ghost"
            onClick={() => {
              dispatch({ type: 'redo' })
            }}
          >
            <Redo />
          </Button>
          <Button
            aria-label="Start the theme over"
            size="icon"
            variant="ghost"
            onClick={() => {
              change(emptyTheme)
            }}
          >
            <RotateCcw />
          </Button>
          <Button
            aria-label="Shuffle the theme"
            size="icon"
            variant="ghost"
            onClick={() => {
              change(shuffled(theme.name, Math.random))
            }}
          >
            <Dice />
          </Button>
          <ContrastBadge computed={computed} />
          <ImportDialog onChange={change} />
          <ExportSheet theme={theme} onChange={change} />
          <CopyAction
            label={tab === 'css' ? 'Styles' : 'Code'}
            icon={<Copy />}
            text={() => (tab === 'css' ? shownCss : shown)}
          />
          <CopyAction label="Share" icon={<Share2 />} text={share} />
        </div>
      </div>

      {narrow ? (
        <div className="playground__stacked">
          {result}
          {side}
        </div>
      ) : (
        <Resizable className="playground__body">
          <Resizable.Panel defaultSize="440px" maxSize="720px" minSize="320px">
            {side}
          </Resizable.Panel>
          <Resizable.Handle aria-label="Resize the controls" />
          <Resizable.Panel>{result}</Resizable.Panel>
        </Resizable>
      )}
    </div>
  )
}
