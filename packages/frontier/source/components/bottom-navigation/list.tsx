'use client'

import { motion, useReducedMotion } from 'motion/react'
import {
  forwardRef,
  type HTMLAttributes,
  type RefObject,
  useCallback,
  useContext,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { type TSelectorBounds, useSelectorDrag } from '../../internal/helpers/use-selector-drag.js'
import { springHighlight, springSelector } from '../../styles/motion.js'

import { bottomNavigationContext } from './context.js'

const itemSelector = ':scope > li > [data-selector-item]'
/** How long the mark waits on a released item for the selection to follow, in milliseconds. */
const selectionWait = 600
/** How long the items may still resize under a mark that just left for another, in milliseconds. */
const chaseTime = 500

/** Whether the mark stays put, leaves for another item, or follows one it left for. */
type TMotion = 'still' | 'travel' | 'chase'

/** The mark springs between items, but stays under the pointer while it is dragged. */
function transitionFor(reduceMotion: boolean | null, dragging: boolean, motion: TMotion) {
  // Behind an item that resizes it has to keep up, not spring after it.
  if (reduceMotion || (motion === 'still' && !dragging)) {
    return { duration: 0 }
  }

  // The goal moves on every frame, so the spring has to keep the speed it already has.
  if (motion === 'chase' && !dragging) {
    return springHighlight
  }

  return dragging ? { ...springSelector, left: { duration: 0 } } : springSelector
}

/** Layout offsets, so a transform around the bar does not distort the measure. */
function boundsOf(item: HTMLElement): TSelectorBounds {
  return {
    left: item.offsetLeft,
    width: item.offsetWidth,
    top: item.offsetTop,
    height: item.offsetHeight,
  }
}

/** The destinations, over a surface that marks the current one and can be dragged to another. */
export const BottomNavigationList = forwardRef<HTMLUListElement, HTMLAttributes<HTMLUListElement>>(
  function BottomNavigationList(
    { className, children, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, ...props },
    ref,
  ) {
    const value = useContext(bottomNavigationContext)?.value
    const list = useRef<HTMLUListElement>(null)
    const [bounds, setBounds] = useState<TSelectorBounds | null>(null)
    const reduceMotion = useReducedMotion()
    const swallowed = useRef(false)
    // Read through a call: the click in between changes it, which types cannot see.
    const wasSwallowed = () => swallowed.current
    useImperativeHandle<HTMLUListElement | null, HTMLUListElement | null>(ref, () => list.current)

    const elements = useCallback(
      () => [...(list.current?.querySelectorAll<HTMLElement>(itemSelector) ?? [])],
      [],
    )
    const elementOf = useCallback(
      (wanted: string) => elements().find((item) => item.dataset.value === wanted),
      [elements],
    )
    const getItems = useCallback(
      () => elements().map((item) => ({ value: item.dataset.value ?? '' })),
      [elements],
    )
    const getItemBounds = useCallback(
      (wanted: string) => {
        const item = elementOf(wanted)

        return item ? boundsOf(item) : null
      },
      [elementOf],
    )
    // On its way to another item, as opposed to following one that resizes.
    const [motionKind, setMotionKind] = useState<TMotion>('still')
    const leftAt = useRef(-Infinity)
    const marked = useRef(value)
    // Where the mark was last measured to, and whether a drag has carried it off since.
    const drawn = useRef<string>(undefined)
    const carried = useRef(false)
    // While a drag holds the mark, a render or a resize must not measure it back.
    const held = useRef(false)
    // The item a drag ended on, while the selection is still the one it started from.
    const pending = useRef<{ from: string | undefined; to: string }>(undefined)
    // Plays the icon of the item the dragged mark is over; with no place, lets go of them all.
    const cueIcons = useCallback(
      (middle?: number) => {
        elements().forEach((item) => {
          if (middle === undefined) {
            delete item.dataset.iconCue
          } else {
            const over = middle >= item.offsetLeft && middle < item.offsetLeft + item.offsetWidth
            item.dataset.iconCue = over ? 'play' : 'rest'
          }
        })
      },
      [elements],
    )
    const measure = useCallback(() => {
      if (held.current) {
        return
      }

      const target = pending.current && pending.current.from === value ? pending.current.to : value

      const next = target === undefined ? null : getItemBounds(target)
      const moving = carried.current || marked.current !== target
      const place = JSON.stringify(next)

      // Measuring the same place again must not cut a spring short.
      if (!moving && drawn.current === place) {
        return
      }

      if (marked.current !== target) {
        leftAt.current = performance.now()
      }

      // A bar that grows back resizes its items while the mark is still on the way.
      const chasing = !moving && performance.now() - leftAt.current < chaseTime
      const following = chasing ? 'chase' : 'still'
      setMotionKind(moving ? 'travel' : following)
      marked.current = target
      drawn.current = place
      carried.current = false
      setBounds(next)
    }, [getItemBounds, value])
    const latestMeasure = useRef(measure)

    useLayoutEffect(() => {
      latestMeasure.current = measure
    }, [measure])

    useLayoutEffect(() => {
      measure()

      if (typeof ResizeObserver === 'undefined') {
        return undefined
      }

      // The items change size as labels show and hide.
      const observer = new ResizeObserver(measure)
      elements().forEach((item) => {
        observer.observe(item)
      })

      return () => {
        observer.disconnect()
      }
    }, [children, elements, measure])

    const drag = useSelectorDrag<string>({
      containerRef: list as unknown as RefObject<HTMLDivElement | null>,
      disabled: false,
      indicatorBounds: bounds,
      getItems,
      getItemElement: elementOf,
      getItemBounds,
      // Only the place along the bar follows the pointer.
      onBoundsChange: (next) => {
        held.current = true
        carried.current = true
        cueIcons(next.left + next.width / 2)
        setBounds((current) => ({ ...current, ...next }))
      },
      onSelect: (next) => {
        if (next !== value) {
          // Measured at the release, so the mark goes straight there instead of back first.
          pending.current = { from: value, to: next }
          // A real click, so a link navigates; after the one that ends the drag is swallowed.
          setTimeout(() => {
            const item = elementOf(next)
            swallowed.current = false
            item?.click()

            // The drag ended without a click of its own, so the guard ate this one.
            if (wasSwallowed()) {
              item?.click()
            }

            // Back to the current one if nothing chose the other, with room for a slow router.
            setTimeout(() => {
              pending.current = undefined
              latestMeasure.current()
            }, selectionWait)
          })
        }
      },
      measureIndicator: measure,
      selectedValue: value,
    })

    return (
      <ul
        {...props}
        ref={list}
        className={classNames('frontier-bottom-navigation__list', className)}
        data-dragging={drag.dragging ? '' : undefined}
        onClickCapture={(event) => {
          const already = event.defaultPrevented
          drag.onClickCapture(event as never)
          swallowed.current = !already && event.defaultPrevented
        }}
        onPointerCancel={(event) => {
          onPointerCancel?.(event)
          held.current = false
          cueIcons()
          drag.onPointerCancel(event as never)
        }}
        onPointerDown={(event) => {
          onPointerDown?.(event)
          drag.onPointerDown(event as never)
        }}
        onPointerMove={(event) => {
          onPointerMove?.(event)
          drag.onPointerMove(event as never)
        }}
        onPointerUp={(event) => {
          onPointerUp?.(event)
          held.current = false
          cueIcons()
          drag.onPointerUp(event as never)
        }}
      >
        {bounds && (
          <motion.li
            aria-hidden="true"
            animate={{
              left: bounds.left,
              width: bounds.width,
              top: bounds.top ?? 0,
              height: bounds.height ?? 0,
            }}
            className="frontier-bottom-navigation__highlight"
            initial={false}
            role="presentation"
            transition={transitionFor(reduceMotion, drag.dragging, motionKind)}
          />
        )}
        {children}
      </ul>
    )
  },
)
