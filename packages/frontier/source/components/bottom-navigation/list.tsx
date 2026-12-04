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
import { springLayout } from '../../styles/motion.js'

import { bottomNavigationContext } from './context.js'

const itemSelector = ':scope > li > [data-selector-item]'

/** The mark springs between items, but stays under the pointer while it is dragged. */
function transitionFor(reduceMotion: boolean | null, dragging: boolean, travelling: boolean) {
  // Behind an item that resizes it has to keep up, not spring after it.
  if (reduceMotion || (!travelling && !dragging)) {
    return { duration: 0 }
  }

  return dragging ? { ...springLayout, left: { duration: 0 } } : springLayout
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
    // Whether the mark is on its way to another item, as opposed to following one that resizes.
    const [travelling, setTravelling] = useState(false)
    const marked = useRef(value)
    const measure = useCallback(() => {
      setTravelling(marked.current !== value)
      marked.current = value
      setBounds(value === undefined ? null : getItemBounds(value))
    }, [getItemBounds, value])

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
        setBounds((current) => ({ ...current, ...next }))
      },
      onSelect: (next) => {
        if (next !== value) {
          // A real click, so a link navigates; after the one that ends the drag is swallowed.
          setTimeout(() => {
            const item = elementOf(next)
            swallowed.current = false
            item?.click()

            // The drag ended without a click of its own, so the guard ate this one.
            if (wasSwallowed()) {
              item?.click()
            }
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
            transition={transitionFor(reduceMotion, drag.dragging, travelling)}
          />
        )}
        {children}
      </ul>
    )
  },
)
