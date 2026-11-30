import type { DOMAttributes, PointerEvent } from 'react'

/** How far the pointer goes, in pixels, before a press counts as a drag. */
const dragThreshold = 3

const presses = new WeakMap<Element, { x: number; y: number }>()

/** Forgets the press on the element, and takes its mark away. */
export function endPress(event: PointerEvent): void {
  presses.delete(event.currentTarget)
  event.currentTarget.removeAttribute('data-moving')
}

export function startPress(event: PointerEvent): void {
  if (event.button === 0) {
    presses.set(event.currentTarget, { x: event.clientX, y: event.clientY })
  }
}

/**
 * Marks the element with `data-moving` once the press on it turns into a drag, so a stylesheet can
 * drop the transition of what follows the pointer. A press alone keeps it, and so do the keys. The
 * attribute is set on the element at once, before the new position is drawn.
 */
export function followPress(event: PointerEvent): void {
  const start = presses.get(event.currentTarget)

  if (start === undefined) {
    return
  }

  if (event.buttons === 0) {
    endPress(event)
  } else if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > dragThreshold) {
    event.currentTarget.setAttribute('data-moving', '')
  }
}

type TPressProps = Pick<
  DOMAttributes<Element>,
  'onPointerCancelCapture' | 'onPointerDownCapture' | 'onPointerMoveCapture' | 'onPointerUpCapture'
>

/** The handlers that mark a drag, which also call those already in `props`. */
export function getPressMoveProps(props: TPressProps): Required<TPressProps> {
  return {
    onPointerCancelCapture: (event) => {
      props.onPointerCancelCapture?.(event)
      endPress(event)
    },
    onPointerDownCapture: (event) => {
      props.onPointerDownCapture?.(event)
      startPress(event)
    },
    onPointerMoveCapture: (event) => {
      props.onPointerMoveCapture?.(event)
      followPress(event)
    },
    onPointerUpCapture: (event) => {
      props.onPointerUpCapture?.(event)
      endPress(event)
    },
  }
}
