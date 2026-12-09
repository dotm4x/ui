import {
  type ReactElement,
  type RefObject,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'

import { sitePath } from '#/site-path.ts'

import type { EditorMessage, FrameMessage, RunMessage } from './messages.ts'

// The dev server refuses the files a page without an origin asks for, so it keeps one there, where
// the only code is yours.
const isolation =
  process.env.NODE_ENV === 'development' ? 'allow-scripts allow-same-origin' : 'allow-scripts'

/** The screens the result can be seen on. `Fill` is the room there is. */
export const screens = {
  fill: { label: 'Fill', width: 0 },
  mobile: { label: 'Mobile', width: 390 },
  tablet: { label: 'Tablet', width: 768 },
  desktop: { label: 'Desktop', width: 1280 },
} as const

export type Screen = keyof typeof screens

/** What the editor can say to the frame at any moment, besides the work itself. */
export interface PreviewHandle {
  paint: (values: { [token: string]: string }) => void
}

/**
 * Runs the code in a frame of its own, without access to the site: what arrives in a shared link
 * is somebody else's code.
 */
export function Preview({
  message,
  screen,
  handle,
  onComputed,
}: {
  message: RunMessage
  screen: Screen
  handle: RefObject<PreviewHandle | null>
  onComputed: (values: { [token: string]: string }) => void
}): ReactElement {
  const frame = useRef<HTMLIFrameElement>(null)
  const room = useRef<HTMLDivElement>(null)
  // Each time the frame says it is ready, as after a reload, it is sent the work again.
  const [ready, setReady] = useState(0)
  const [listening, setListening] = useState(false)
  const [error, setError] = useState<string>()
  const [size, setSize] = useState({ width: 0, height: 0 })
  const { width } = screens[screen]
  const scale = width && size.width ? Math.min(1, size.width / width) : 1

  useImperativeHandle(handle, () => ({
    paint: (values) => {
      const painted: EditorMessage = { type: 'paint', values }
      frame.current?.contentWindow?.postMessage(painted, '*')
    },
  }))

  useEffect(() => {
    const receive = (event: MessageEvent<FrameMessage>) => {
      if (event.source !== frame.current?.contentWindow) {
        return
      }

      if (event.data.type === 'ready') {
        setReady((times) => times + 1)
      } else if (event.data.type === 'computed') {
        onComputed(event.data.values)
      } else {
        setError(event.data.error)
      }
    }

    window.addEventListener('message', receive)
    // The frame comes after the ear: the page is drawn before it runs, and would miss the first word.
    setListening(true)

    return () => {
      window.removeEventListener('message', receive)
    }
  }, [onComputed])

  useEffect(() => {
    if (ready > 0) {
      frame.current?.contentWindow?.postMessage(message, '*')
    }
  }, [message, ready])

  useEffect(() => {
    const element = room.current

    if (!element || typeof ResizeObserver === 'undefined') {
      return undefined
    }

    const observer = new ResizeObserver(([entry]) => {
      setSize({
        width: entry?.contentRect.width ?? 0,
        height: entry?.contentRect.height ?? 0,
      })
    })
    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <div className="playground__preview">
      <div ref={room} className="playground__room">
        <div
          className="playground__screen"
          data-screen={screen}
          style={width ? { inlineSize: width * scale } : undefined}
        >
          {listening && (
            <iframe
              ref={frame}
              sandbox={isolation}
              src={sitePath('/playground/frame')}
              title="Result"
              style={
                width
                  ? { inlineSize: width, blockSize: size.height / scale, scale: String(scale) }
                  : undefined
              }
            />
          )}
        </div>
      </div>
      {error ? (
        <pre role="alert" className="playground__error">
          {error}
        </pre>
      ) : null}
    </div>
  )
}
