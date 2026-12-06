import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { type ReactElement, useEffect, useRef } from 'react'

import { durationFast, springHighlight } from '../../../styles/motion.js'
import { classNames } from '../../helpers/class-names.js'
import { measureTarget } from '../animated-highlight/use-animated-highlight.js'

import './current-rail.css'

/** The groups that draw a guide line, which the marker rests on. */
const railSelector = '.frontier-tree__group-content, .frontier-sidebar__submenu-content'

/** Where the marker rests: on the guide line that leads to the row, at the height of the row. */
interface RailPosition {
  left: number
  top: number
  height: number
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

function samePosition(first: RailPosition | null, second: RailPosition | null): boolean {
  if (first === null || second === null) {
    return first === second
  }

  return first.left === second.left && first.top === second.top && first.height === second.height
}

export interface CurrentRailProps {
  /** Finds the current row among those of the container. */
  selector: string
  /** Gives the row to mark instead, such as the trigger of the closed group that hides it. */
  resolve?: ((row: HTMLElement) => HTMLElement) | undefined
  className?: string | undefined
}

/**
 * The marker of the current row. It sits on the guide line that leads to the row, and when the
 * current row changes it moves straight to the new one. Render it as a direct child of the
 * positioned container that holds the rows. The container gets `data-current-indicator` once the
 * marker works, so the rows can stop drawing their own.
 */
export function CurrentRail({ selector, resolve, className }: CurrentRailProps): ReactElement {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion() ?? false
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const height = useMotionValue(0)
  const opacity = useMotionValue(0)

  useEffect(() => {
    const element = ref.current
    const container = element?.parentElement
    if (!element || !container) {
      return undefined
    }

    let frame: number | null = null
    let lastTarget: HTMLElement | null = null
    let lastPosition: RailPosition | null = null

    const update = () => {
      frame = null
      const found = container.querySelector<HTMLElement>(selector)
      const target = found && resolve ? resolve(found) : found
      const position = target ? measurePosition(container, target, element.offsetWidth || 2) : null

      if (!target || !position) {
        if (lastTarget) {
          lastTarget = null
          animate(opacity, 0, { duration: durationFast })
        }

        return
      }

      if (target === lastTarget && samePosition(lastPosition, position)) {
        return
      }

      // The first position, and the same row that moves because the tree around it changed, are
      // applied at once. Only a change of row travels.
      const instant = prefersReducedMotion || lastPosition === null || target === lastTarget
      const wasHidden = lastTarget === null

      const settle = (value: typeof x, to: number) => {
        if (instant) {
          value.jump(to)
        } else {
          animate(value, to, springHighlight)
        }
      }

      settle(x, position.left)
      settle(y, position.top)
      settle(height, position.height)

      if (instant || wasHidden) {
        opacity.jump(1)
      } else {
        animate(opacity, 1, { duration: durationFast })
      }

      lastTarget = target
      lastPosition = position
    }

    const schedule = () => {
      frame ??= requestAnimationFrame(update)
    }

    const mutations = new MutationObserver(schedule)
    mutations.observe(container, {
      attributes: true,
      attributeFilter: [
        'data-current',
        'data-disabled',
        'data-active',
        'data-selected',
        'aria-current',
        'aria-expanded',
      ],
      childList: true,
      subtree: true,
    })
    const resizes = new ResizeObserver(schedule)
    resizes.observe(container)
    // A group that opens or closes inside a scroller resizes its children, not the scroller.
    for (const child of container.children) {
      if (child !== element) {
        resizes.observe(child)
      }
    }

    container.setAttribute('data-current-indicator', '')
    schedule()

    return () => {
      if (frame !== null) {
        cancelAnimationFrame(frame)
      }

      mutations.disconnect()
      resizes.disconnect()
      container.removeAttribute('data-current-indicator')
    }
  }, [height, opacity, prefersReducedMotion, resolve, selector, x, y])

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={classNames('frontier-current-rail', className)}
      style={{ height, opacity, x, y }}
    />
  )
}
