/** Where the pointer is over a background, from its top left, and the last presses on it. */
export interface Pointer {
  x: number
  y: number
  inside: boolean
  /** Each press, with when it happened, in milliseconds. */
  presses: { x: number; y: number; at: number }[]
}

/** Follows the pointer on the background that holds the element. The layer itself takes no events. */
export function trackPointer(element: HTMLElement): { pointer: Pointer; stop: () => void } {
  const root = element.closest<HTMLElement>('.frontier-backdrop') ?? element
  const pointer: Pointer = { x: -1e4, y: -1e4, inside: false, presses: [] }

  const place = (event: PointerEvent): { x: number; y: number } => {
    const box = root.getBoundingClientRect()

    return { x: event.clientX - box.left, y: event.clientY - box.top }
  }

  const move = (event: PointerEvent): void => {
    Object.assign(pointer, place(event), { inside: true })
  }

  const leave = (): void => {
    pointer.inside = false
  }

  const press = (event: PointerEvent): void => {
    pointer.presses = [...pointer.presses.slice(-7), { ...place(event), at: performance.now() }]
  }

  root.addEventListener('pointermove', move)
  root.addEventListener('pointerleave', leave)
  root.addEventListener('pointerdown', press)

  return {
    pointer,
    stop: () => {
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', leave)
      root.removeEventListener('pointerdown', press)
    },
  }
}
