import { type RefObject, useEffect, useRef, useState } from 'react'

import { reduceDynamicHeaderState, scrollThreshold } from '../helpers/dynamic-state.js'
import type { TDynamicHeaderState, TScrollTracker } from '../types.js'

/** The element the header sticks to: the closest one that scrolls, or else the window. */
function scrollerOf(element: HTMLElement | null): HTMLElement | undefined {
  let parent = element?.parentElement

  while (parent && parent !== document.body && parent !== document.documentElement) {
    if (/auto|scroll/.test(getComputedStyle(parent).overflowY)) {
      return parent
    }

    parent = parent.parentElement
  }

  return undefined
}

/**
 * Tracks the scroll of its container and returns the dynamic header state. The listener is
 * only attached while `enabled` is true. While `locked` is true the header
 * never hides, such as when its navigation panel is open.
 */
export function useDynamicHeaderState(
  elementRef: RefObject<HTMLElement | null>,
  enabled: boolean,
  locked = false,
): TDynamicHeaderState {
  const [state, setState] = useState<TDynamicHeaderState>('attached')
  const lockedRef = useRef(locked)

  useEffect(() => {
    lockedRef.current = locked
  }, [locked])

  useEffect(() => {
    if (!enabled) {
      setState('attached')
      return undefined
    }

    const scroller = scrollerOf(elementRef.current)
    const target: HTMLElement | Window = scroller ?? window
    const position = (): number => scroller?.scrollTop ?? window.scrollY
    const tracker: TScrollTracker = {
      lastY: position(),
      direction: 0,
      distance: 0,
    }
    let current: TDynamicHeaderState = position() > scrollThreshold ? 'scrolled' : 'attached'
    setState(current)

    const handleScroll = () => {
      const hide = !lockedRef.current && !elementRef.current?.contains(document.activeElement)
      const next = reduceDynamicHeaderState(current, position(), tracker, hide)
      if (next !== current) {
        current = next
        setState(next)
      }
    }

    target.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      target.removeEventListener('scroll', handleScroll)
    }
  }, [enabled, elementRef])

  return state
}
