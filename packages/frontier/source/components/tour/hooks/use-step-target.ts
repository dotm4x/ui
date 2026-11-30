import { type RefObject, useLayoutEffect, useState } from 'react'

/** What a step points at: a CSS selector, or a ref to the element. */
export type TTourTarget = RefObject<Element | null> | string

export interface TTargetBox {
  readonly height: number
  readonly width: number
  readonly x: number
  readonly y: number
}

interface TStepTarget {
  readonly box: TTargetBox | null
  readonly element: Element | null
}

const nothing: TStepTarget = { box: null, element: null }

function find(target: TTourTarget | undefined): Element | null {
  if (typeof target === 'string') {
    return document.querySelector(target)
  }

  return target?.current ?? null
}

function isInView({ bottom, left, right, top }: DOMRect): boolean {
  return top >= 0 && left >= 0 && bottom <= window.innerHeight && right <= window.innerWidth
}

function isSame(first: TStepTarget, second: TStepTarget): boolean {
  return (
    first.element === second.element &&
    first.box?.x === second.box?.x &&
    first.box?.y === second.box?.y &&
    first.box?.width === second.box?.width &&
    first.box?.height === second.box?.height
  )
}

/**
 * Finds the element of a step, brings it into view, and follows where it is while the page or the
 * element changes size or scrolls.
 */
export function useStepTarget(target: TTourTarget | undefined, active: boolean): TStepTarget {
  const [found, setFound] = useState(nothing)

  useLayoutEffect(() => {
    if (!active) {
      return undefined
    }

    const element = find(target)

    if (element !== null && !isInView(element.getBoundingClientRect())) {
      // At once: the light is what moves smoothly from one element to the next.
      element.scrollIntoView({ block: 'center', inline: 'nearest' })
    }

    function measure(): void {
      const rect = element?.getBoundingClientRect()
      const next: TStepTarget = {
        box: rect ? { height: rect.height, width: rect.width, x: rect.x, y: rect.y } : null,
        element,
      }
      setFound((current) => (isSame(current, next) ? current : next))
    }

    measure()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(document.body)

    if (element !== null) {
      observer?.observe(element)
    }

    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, true)

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure, true)
    }
  }, [target, active])

  return found
}
