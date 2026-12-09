'use client'

import { InfiniteCanvas } from '@dotm4x/ui'
import {
  Component,
  type ComponentType,
  type ReactElement,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react'

import type { EditorMessage, FrameMessage, RunMessage } from './messages.ts'
import { runCode } from './run-code.ts'
import { useSmoothChange } from './theme/use-smooth-change.ts'

// Reading every variable is slow, so it waits for the changes to pause.
const settle = 150

const answer = (message: FrameMessage) => {
  // The frame is sandboxed, so it has no origin to name.
  window.parent.postMessage(message, '*')
}

/** Shows what the code throws while it renders, instead of an empty frame. */
class Guard extends Component<{ children: ReactNode }, { error?: string | undefined }> {
  public override state: { error?: string | undefined } = {}

  public static getDerivedStateFromError(error: Error): { error: string } {
    return { error: error.message }
  }

  public override componentDidCatch(error: Error): void {
    answer({ type: 'ran', error: error.message })
  }

  public override render(): ReactNode {
    return this.state.error ? null : this.props.children
  }
}

/** A minified stylesheet writes `360ms` as `.36s`; the sliders count in milliseconds. */
function asWritten(name: string, value: string): string {
  return name.includes('duration') && /\ds$/.test(value) && !value.endsWith('ms')
    ? `${String(Number.parseFloat(value) * 1000)}ms`
    : value
}

function sheet(id: string, text: string): void {
  const style =
    document.getElementById(id) ?? document.head.appendChild(document.createElement('style'))
  style.id = id
  style.textContent = text
}

type Defaults = { [mode in RunMessage['mode']]: { [token: string]: string } }

/** What every variable is before any theme, in both modes. Read before the first one is applied. */
function readDefaults(tokens: readonly string[]): Defaults {
  const root = document.documentElement
  root.dataset.theme = 'm4x'

  const read = (mode: RunMessage['mode']) => {
    root.dataset.mode = mode
    const style = getComputedStyle(root)

    return Object.fromEntries(tokens.map((name) => [name, style.getPropertyValue(name).trim()]))
  }

  return { light: read('light'), dark: read('dark') }
}

/**
 * The controls of the canvas belong to the tool, not to what is being themed: every variable is set
 * back on them. All of them, since some are worked out from others before the controls get them.
 */
function untouched(values: { [token: string]: string }): string {
  const back = Object.entries(values)
    .filter(([, value]) => value)
    .map(([name, value]) => `${name}: ${value};`)

  return `.m4x-infinite-canvas__controls { ${back.join(' ')} font-family: var(--m4x-font-family); }`
}

function apply({ css, styles, theme, mode, fonts }: RunMessage): void {
  const root = document.documentElement
  root.dataset.mode = mode
  root.dataset.theme = theme
  // What was painted while dragging is in the theme now, or was undone.
  root.removeAttribute('style')

  sheet('playground-theme', css)
  sheet('playground-styles', styles)

  for (const href of fonts) {
    if (!document.head.querySelector(`link[href="${CSS.escape(href)}"]`)) {
      document.head.append(
        Object.assign(document.createElement('link'), { rel: 'stylesheet', href }),
      )
    }
  }
}

/** The page inside the playground's frame: it shows what the editor sends it, in its theme. */
export function PlaygroundFrame(): ReactElement {
  const [running, setRunning] = useState<{ Example: ComponentType; turn: number }>()
  const [place, setPlace] = useState({ scene: '', board: false })
  const stage = useRef<HTMLElement>(null)
  const smooth = useSmoothChange(stage)

  useEffect(() => {
    let last: string | undefined
    let turn = 0
    let defaults: Defaults | undefined
    let reading: ReturnType<typeof setTimeout> | undefined

    const run = (message: RunMessage) => {
      smooth()
      defaults ??= readDefaults(message.tokens)
      apply(message)
      sheet('playground-chrome', untouched(defaults[message.mode]))
      setPlace({ scene: message.scene, board: message.board })

      clearTimeout(reading)
      reading = setTimeout(() => {
        const style = getComputedStyle(document.documentElement)
        answer({
          type: 'computed',
          values: Object.fromEntries(
            message.tokens.map((name) => [
              name,
              asWritten(name, style.getPropertyValue(name).trim()),
            ]),
          ),
        })
      }, settle)

      if (message.code === last) {
        return
      }

      last = message.code

      try {
        turn += 1
        setRunning({ Example: runCode(message.code), turn })
        answer({ type: 'ran' })
      } catch (error) {
        answer({ type: 'ran', error: error instanceof Error ? error.message : String(error) })
      }
    }

    const receive = (event: MessageEvent<EditorMessage>) => {
      // Only the page around the frame may tell it what to run.
      if (event.source !== window.parent) {
        return
      }

      if (event.data.type === 'run') {
        run(event.data)
      } else {
        for (const [token, value] of Object.entries(event.data.values)) {
          document.documentElement.style.setProperty(token, value)
        }
      }
    }

    window.addEventListener('message', receive)
    answer({ type: 'ready' })

    return () => {
      clearTimeout(reading)
      window.removeEventListener('message', receive)
    }
  }, [smooth])

  const result = running ? (
    // A new turn is a new component, which starts from nothing.
    <Guard key={running.turn}>
      <running.Example />
    </Guard>
  ) : null

  return (
    <main ref={stage} className="playground-frame">
      {place.board ? (
        <div className="theme-editor__canvas">
          {/* Keyed by the template, so each one starts fitted. */}
          <InfiniteCanvas key={place.scene} aria-label="Preview canvas" fitOnMount>
            <InfiniteCanvas.Background className="theme-editor__paper" />
            <InfiniteCanvas.Content className="theme-editor__board">
              <div className="theme-editor__stage theme-editor__frame playground-board screen-frame">
                {result}
              </div>
            </InfiniteCanvas.Content>
            <InfiniteCanvas.Controls />
          </InfiniteCanvas>
        </div>
      ) : (
        <div className="playground-stage">{result}</div>
      )}
    </main>
  )
}
