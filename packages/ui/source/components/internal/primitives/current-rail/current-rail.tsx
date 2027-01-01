'use client'

import { animate, motion, type MotionValue, useMotionValue, useReducedMotion } from 'motion/react'
import { type ReactElement, type RefObject, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { durationFast, springHighlight } from '../../../../styles/motion.js'
import { measureTarget } from '../../../effects/highlight/use-animated-highlight.js'
import { classNames } from '../../helpers/class-names.js'

import './current-rail.css'

/** The groups that draw a guide line, which the marker rests on. */
const railSelector = '.m4x-tree__group-content, .m4x-sidebar__submenu-content'

/** Attributes whose change can move or replace a marked row. */
const observedAttributes = [
  'data-current',
  'data-disabled',
  'data-active',
  'data-selected',
  'data-dragged',
  'aria-current',
  'aria-expanded',
]

/** Where the marker rests: on the guide line that leads to the row, at the height of the row. */
interface RailPosition {
  left: number
  top: number
  height: number
}

interface RailMotion {
  height: MotionValue<number>
  opacity: MotionValue<number>
  x: MotionValue<number>
  y: MotionValue<number>
}

function measurePosition(
  container: HTMLElement,
  row: HTMLElement,
  barWidth: number,
): RailPosition | null {
  const bounds = measureTarget(container, row)
  if (!bounds) {
    return null
  }

  const inset = Number.parseFloat(getComputedStyle(row).paddingBlockStart) || 0
  const rail = row.parentElement?.closest<HTMLElement>(railSelector)
  const railBounds = rail ? measureTarget(container, rail) : null
  const line = rail ? Number.parseFloat(getComputedStyle(rail).borderInlineStartWidth) || 1 : 0

  return {
    left: railBounds ? railBounds.left + line / 2 - barWidth / 2 : bounds.left,
    top: bounds.top + inset,
    height: Math.max(bounds.height - inset * 2, 0),
  }
}

/** Measures the row where it is drawn, including layout transforms while rows animate. */
function measureVisualPosition(
  container: HTMLElement,
  row: HTMLElement,
  barWidth: number,
): RailPosition | null {
  const containerRect = container.getBoundingClientRect()
  const rowRect = row.getBoundingClientRect()
  if (rowRect.width === 0 && rowRect.height === 0) {
    return null
  }

  const inset = Number.parseFloat(getComputedStyle(row).paddingBlockStart) || 0
  const rail = row.parentElement?.closest<HTMLElement>(railSelector)
  const railRect = rail?.getBoundingClientRect()
  const line = rail ? Number.parseFloat(getComputedStyle(rail).borderInlineStartWidth) || 1 : 0
  const left = railRect
    ? railRect.left + container.scrollLeft - containerRect.left + line / 2 - barWidth / 2
    : rowRect.left + container.scrollLeft - containerRect.left
  const top = rowRect.top + container.scrollTop - containerRect.top

  return {
    left,
    top: top + inset,
    height: Math.max(rowRect.height - inset * 2, 0),
  }
}

function samePosition(first: RailPosition | null, second: RailPosition | null): boolean {
  if (first === null || second === null) {
    return first === second
  }

  return first.left === second.left && first.top === second.top && first.height === second.height
}

function applyPosition(
  values: RailMotion,
  position: RailPosition,
  instant: boolean,
  wasHidden: boolean,
): void {
  const settle = (value: MotionValue<number>, to: number) => {
    if (instant) {
      value.jump(to)
    } else {
      animate(value, to, springHighlight)
    }
  }

  settle(values.x, position.left)
  settle(values.y, position.top)
  settle(values.height, position.height)

  if (instant || wasHidden) {
    values.opacity.jump(1)
  } else {
    animate(values.opacity, 1, { duration: durationFast })
  }
}

interface RailTarget {
  id: number
  row: HTMLElement
}

/** A row that gets marked takes over the marker of a row that no longer is, so the marker travels. */
function assignMarkerIds(previous: RailTarget[], rows: HTMLElement[]): RailTarget[] {
  if (previous.length === rows.length && previous.every(({ row }, index) => row === rows[index])) {
    return previous
  }

  const kept = new Set(rows)
  const free = previous.filter(({ row }) => !kept.has(row)).map(({ id }) => id)
  let nextId = Math.max(-1, ...previous.map(({ id }) => id)) + 1

  return rows.map((row) => ({
    id: previous.find((marker) => marker.row === row)?.id ?? free.shift() ?? nextId++,
    row,
  }))
}

function observeRail(
  container: HTMLElement,
  skip: Element | null,
  onChange: () => void,
): () => void {
  const mutations = new MutationObserver(onChange)
  mutations.observe(container, {
    attributes: true,
    attributeFilter: observedAttributes,
    childList: true,
    subtree: true,
  })

  const resizes = new ResizeObserver(onChange)
  resizes.observe(container)
  for (const child of container.children) {
    if (child !== skip && !child.classList.contains('m4x-current-rail')) {
      resizes.observe(child)
    }
  }

  return () => {
    mutations.disconnect()
    resizes.disconnect()
  }
}

export interface CurrentRailProps {
  /** Finds the current row among those of the container. */
  selector: string
  /** Gives the row to mark instead, such as the trigger of the closed group that hides it. */
  resolve?: ((row: HTMLElement) => HTMLElement) | undefined
  className?: string | undefined
  /** Renders one marker for every matched row instead of only the first. */
  multiple?: boolean | undefined
  /** Container that holds the rows. Defaults to the marker's parent element. */
  containerRef?: RefObject<HTMLElement | null> | undefined
  /** Hides the markers without removing them, such as while a row is being dragged. */
  paused?: boolean | undefined
}

interface CurrentRailMarkerProps {
  paused: boolean
  target: HTMLElement | null
  version: number
  className?: string | undefined
}

function CurrentRailMarker({
  className,
  paused,
  target,
  version,
}: CurrentRailMarkerProps): ReactElement {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion() ?? false
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const height = useMotionValue(0)
  const opacity = useMotionValue(0)
  const lastTarget = useRef<HTMLElement | null>(null)
  const lastPosition = useRef<RailPosition | null>(null)

  useLayoutEffect(() => {
    const element = ref.current
    const container = element?.parentElement
    if (!element || !container) {
      return undefined
    }

    if (paused) {
      lastTarget.current = null
      lastPosition.current = null
      animate(opacity, 0, { duration: durationFast })
      return undefined
    }

    if (!target) {
      if (lastTarget.current !== null) {
        lastTarget.current = null
        animate(opacity, 0, { duration: durationFast })
      }

      return undefined
    }

    const barWidth = element.offsetWidth || 2
    const measured = measurePosition(container, target, barWidth)
    if (!measured) {
      animate(opacity, 0, { duration: durationFast })
      return undefined
    }

    const sameTarget = target === lastTarget.current
    const visual = sameTarget ? measureVisualPosition(container, target, barWidth) : null
    const position = visual ?? measured

    if (!sameTarget || !samePosition(lastPosition.current, position)) {
      // The first position, and the same row that moves because the tree around it changed, are
      // applied at once. Only a change of row travels.
      const instant = prefersReducedMotion || lastPosition.current === null || sameTarget
      const wasHidden = lastTarget.current === null

      applyPosition({ height, opacity, x, y }, position, instant, wasHidden)
      lastTarget.current = target
      lastPosition.current = position
    }

    if (!sameTarget || prefersReducedMotion) {
      return undefined
    }

    // A row moved by a layout animation is drawn away from its final offset until the animation
    // settles. Follow the drawn position for a few frames so the marker stays on the row.
    let frame: number | null = null
    let stableFrames = 0
    let lastVisual = position

    const followVisual = () => {
      frame = null
      const visual = measureVisualPosition(container, target, barWidth)
      if (!visual) {
        return
      }

      if (samePosition(lastVisual, visual)) {
        stableFrames += 1
      } else {
        stableFrames = 0
        lastVisual = visual
        x.jump(visual.left)
        y.jump(visual.top)
        height.jump(visual.height)
        lastPosition.current = visual
        // Motion writes its next style on the following frame. Write the drawn position now too,
        // so the marker never trails a moving row by a frame.
        element.style.transform = `translateX(${String(visual.left)}px) translateY(${String(visual.top)}px)`
        element.style.height = `${String(visual.height)}px`
      }

      if (stableFrames < 2) {
        frame = requestAnimationFrame(followVisual)
      }
    }

    frame = requestAnimationFrame(followVisual)

    return () => {
      if (frame !== null) {
        cancelAnimationFrame(frame)
      }
    }
  }, [height, opacity, paused, prefersReducedMotion, target, version, x, y])

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={classNames('m4x-current-rail', className)}
      style={{ height, opacity, x, y }}
    />
  )
}

/**
 * The marker of the current row. It sits on the guide line that leads to the row, and when the
 * current row changes it moves straight to the new one. Render it as a direct child of the
 * positioned container that holds the rows. The container gets `data-current-indicator` once the
 * marker works, so the rows can stop drawing their own.
 */
export function CurrentRail({
  className,
  containerRef,
  multiple = false,
  paused = false,
  resolve,
  selector,
}: CurrentRailProps): ReactElement {
  const anchorRef = useRef<HTMLSpanElement>(null)
  const [targets, setTargets] = useState<RailTarget[]>([])
  const [version, setVersion] = useState(0)

  useLayoutEffect(() => {
    const container = containerRef?.current ?? anchorRef.current?.parentElement
    if (!container) {
      return undefined
    }

    const refresh = () => {
      let found: HTMLElement[]
      if (multiple) {
        found = Array.from(container.querySelectorAll<HTMLElement>(selector))
      } else {
        const row = container.querySelector<HTMLElement>(selector)
        found = row ? [row] : []
      }

      const next = found
        .map((row) => (resolve ? resolve(row) : row))
        .filter((row): row is HTMLElement => Boolean(row))

      setTargets((previous) => assignMarkerIds(previous, next))
      setVersion((current) => current + 1)
    }

    const stop = observeRail(container, anchorRef.current, () => {
      flushSync(refresh)
    })
    container.setAttribute('data-current-indicator', '')
    refresh()

    return () => {
      stop()
      container.removeAttribute('data-current-indicator')
    }
  }, [containerRef, multiple, resolve, selector])

  return (
    <>
      <span ref={anchorRef} hidden />
      {multiple ? (
        targets.map(({ id, row }) => (
          <CurrentRailMarker
            className={className}
            key={id}
            paused={paused}
            target={row}
            version={version}
          />
        ))
      ) : (
        <CurrentRailMarker
          className={className}
          paused={paused}
          target={targets[0]?.row ?? null}
          version={version}
        />
      )}
    </>
  )
}
