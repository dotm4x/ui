'use client'

import {
  type FocusEvent,
  forwardRef,
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { infiniteCanvasContext } from './context.js'
import { clamp, fitWidth, zoomAround } from './helpers/view.js'
import { messages } from './messages.js'
import type { CanvasView, InfiniteCanvasProps } from './types.js'

const step = 1.25
const arrowStep = 40
const wheelSpeed = 0.01

const arrows: { [key: string]: readonly [number, number] } = {
  ArrowUp: [0, 1],
  ArrowDown: [0, -1],
  ArrowLeft: [1, 0],
  ArrowRight: [-1, 0],
}

/** Whether Space already means something to what has the focus. */
const usesSpace = (target: EventTarget | null) =>
  target instanceof Element &&
  target.closest('input, textarea, select, button, a, [contenteditable], [role]:not([data-canvas])')

/** Whether something between the target and the canvas can still scroll that way. */
function scrolls(target: EventTarget | null, canvas: Element, x: number, y: number): boolean {
  for (let node = target; node instanceof Element && node !== canvas; node = node.parentElement) {
    const { overflowX, overflowY } = getComputedStyle(node)
    const can = (overflow: string, at: number, room: number, by: number) =>
      /auto|scroll/.test(overflow) && room > 0 && (by > 0 ? at < room - 1 : by < 0 && at > 0)

    if (
      can(overflowY, node.scrollTop, node.scrollHeight - node.clientHeight, y) ||
      can(overflowX, node.scrollLeft, node.scrollWidth - node.clientWidth, x)
    ) {
      return true
    }
  }

  return false
}

export const InfiniteCanvasRoot = forwardRef<HTMLDivElement, InfiniteCanvasProps>(
  function InfiniteCanvasRoot(
    {
      view: controlled,
      defaultView = { x: 0, y: 0, zoom: 1 },
      onViewChange,
      minZoom = 0.1,
      maxZoom = 4,
      fitOnMount = false,
      className,
      children,
      onKeyDown,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onFocus,
      ...props
    },
    ref,
  ) {
    const text = useMessages(messages)

    const canvas = useRef<HTMLDivElement>(null)
    const content = useRef<HTMLDivElement>(null)
    const [own, setOwn] = useState(defaultView)
    const view = controlled ?? own
    // Several events arrive between renders: each one has to build on the last.
    const latest = useRef(view)
    latest.current = view
    const space = useRef(false)
    const hovered = useRef(false)
    const pointers = useRef(new Map<number, { x: number; y: number }>())
    const [panning, setPanning] = useState(false)
    // The node is also needed here, so the ref of the consumer is filled by hand.
    const keep = (node: HTMLDivElement | null) => {
      canvas.current = node

      if (typeof ref === 'function') {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    }

    const change = useCallback(
      (next: CanvasView) => {
        latest.current = next
        setOwn(next)
        onViewChange?.(next)
      },
      [onViewChange],
    )

    const zoomAt = useCallback(
      (zoom: number, point?: { x: number; y: number }) => {
        const box = canvas.current
        const middle = { x: (box?.clientWidth ?? 0) / 2, y: (box?.clientHeight ?? 0) / 2 }
        change(zoomAround(latest.current, clamp(zoom, minZoom, maxZoom), point ?? middle))
      },
      [change, maxZoom, minZoom],
    )

    const panBy = useCallback(
      (x: number, y: number) => {
        change({ ...latest.current, x: latest.current.x + x, y: latest.current.y + y })
      },
      [change],
    )

    const fit = useCallback(() => {
      const box = canvas.current
      const inside = content.current

      if (box && inside) {
        change(
          fitWidth(
            { width: inside.offsetWidth, height: inside.offsetHeight },
            { width: box.clientWidth, height: box.clientHeight },
            minZoom,
          ),
        )
      }
    }, [change, minZoom])

    const fitted = useRef(false)

    useLayoutEffect(() => {
      if (fitOnMount && !fitted.current) {
        fitted.current = true
        fit()
      }
    }, [fit, fitOnMount])

    const place = (clientX: number, clientY: number) => {
      const rect = canvas.current?.getBoundingClientRect()

      return { x: clientX - (rect?.left ?? 0), y: clientY - (rect?.top ?? 0) }
    }

    // React listens to the wheel passively, and the page must not scroll or zoom with the canvas.
    useEffect(() => {
      const box = canvas.current

      const wheel = (event: WheelEvent) => {
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault()
          const factor = Math.exp(-clamp(event.deltaY, -30, 30) * wheelSpeed)
          zoomAt(latest.current.zoom * factor, place(event.clientX, event.clientY))
        } else if (box && !scrolls(event.target, box, event.deltaX, event.deltaY)) {
          event.preventDefault()
          const [x, y] = event.shiftKey
            ? [event.deltaY, event.deltaX]
            : [event.deltaX, event.deltaY]
          panBy(-x, -y)
        }
      }

      box?.addEventListener('wheel', wheel, { passive: false })

      return () => {
        box?.removeEventListener('wheel', wheel)
      }
    }, [panBy, zoomAt])

    // Space is heard on the window: the pointer can be over the canvas while nothing in it has focus.
    useEffect(() => {
      const press = (event: globalThis.KeyboardEvent) => {
        const focused = canvas.current?.contains(document.activeElement)

        if (event.code === 'Space' && (hovered.current || focused) && !usesSpace(event.target)) {
          event.preventDefault()
          space.current = true
        }
      }

      const release = (event: globalThis.KeyboardEvent) => {
        if (event.code === 'Space') {
          space.current = false
        }
      }

      window.addEventListener('keydown', press)
      window.addEventListener('keyup', release)

      return () => {
        window.removeEventListener('keydown', press)
        window.removeEventListener('keyup', release)
      }
    }, [])

    const down = (event: PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(event)
      // A finger drags the empty canvas; a mouse needs Space or its middle button, so that what is
      // inside keeps working.
      const empty = event.target === event.currentTarget || event.target === content.current
      const drags = event.button === 1 || space.current || (event.pointerType === 'touch' && empty)

      if (drags) {
        event.preventDefault()
        // jsdom has no pointer capture.
        if ('setPointerCapture' in event.currentTarget) {
          event.currentTarget.setPointerCapture(event.pointerId)
        }

        pointers.current.set(event.pointerId, place(event.clientX, event.clientY))
        setPanning(true)
      }
    }

    const move = (event: PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(event)
      const from = pointers.current.get(event.pointerId)

      if (!from) {
        return
      }

      const to = place(event.clientX, event.clientY)
      const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1]
      pointers.current.set(event.pointerId, to)

      if (other) {
        // Two fingers: the distance between them scales, and their middle carries the content.
        const before = Math.hypot(from.x - other.x, from.y - other.y)
        const after = Math.hypot(to.x - other.x, to.y - other.y)
        panBy((to.x - from.x) / 2, (to.y - from.y) / 2)

        if (before > 0) {
          zoomAt((latest.current.zoom * after) / before, {
            x: (to.x + other.x) / 2,
            y: (to.y + other.y) / 2,
          })
        }
      } else {
        panBy(to.x - from.x, to.y - from.y)
      }
    }

    const end = (event: PointerEvent<HTMLDivElement>) => {
      pointers.current.delete(event.pointerId)
      setPanning(pointers.current.size > 0)
    }

    const key = (event: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event)

      // Keys typed in the content belong to it.
      if (event.target !== event.currentTarget || event.ctrlKey || event.metaKey) {
        return
      }

      const arrow = arrows[event.key]

      if (arrow) {
        panBy(arrow[0] * arrowStep, arrow[1] * arrowStep)
      } else if (event.key === '+' || event.key === '=') {
        zoomAt(latest.current.zoom * step)
      } else if (event.key === '-') {
        zoomAt(latest.current.zoom / step)
      } else if (event.key === '0') {
        zoomAt(1)
      } else if (event.key === '1') {
        fit()
      } else {
        return
      }

      event.preventDefault()
    }

    // The canvas does not scroll, so what takes the focus out of sight has to be brought in.
    const focus = (event: FocusEvent<HTMLDivElement>) => {
      onFocus?.(event)

      if (event.target !== event.currentTarget && event.target.matches(':focus-visible')) {
        const box = event.currentTarget.getBoundingClientRect()
        const item = event.target.getBoundingClientRect()
        const shift = (start: number, endAt: number, low: number, high: number) =>
          start < low || endAt > high ? (low + high - start - endAt) / 2 : 0
        const x = shift(item.left, item.right, box.left, box.right)
        const y = shift(item.top, item.bottom, box.top, box.bottom)

        if (x !== 0 || y !== 0) {
          panBy(x, y)
        }
      }
    }

    return (
      <infiniteCanvasContext.Provider
        value={{
          view,
          content,
          zoomTo: zoomAt,
          zoomIn: () => {
            zoomAt(latest.current.zoom * step)
          },
          zoomOut: () => {
            zoomAt(latest.current.zoom / step)
          },
          panBy,
          fit,
        }}
      >
        <div
          aria-label={text.canvas}
          role="application"
          tabIndex={0}
          {...props}
          ref={keep}
          className={classNames('frontier-infinite-canvas', className)}
          data-canvas=""
          data-panning={panning ? '' : undefined}
          onFocus={focus}
          onKeyDown={key}
          onPointerCancel={(event) => {
            onPointerCancel?.(event)
            end(event)
          }}
          onPointerDown={down}
          onPointerEnter={() => {
            hovered.current = true
          }}
          onPointerLeave={() => {
            hovered.current = false
          }}
          onPointerMove={move}
          onPointerUp={(event) => {
            onPointerUp?.(event)
            end(event)
          }}
        >
          {children}
        </div>
      </infiniteCanvasContext.Provider>
    )
  },
)
