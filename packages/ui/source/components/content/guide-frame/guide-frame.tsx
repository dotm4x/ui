import {
  Children,
  type CSSProperties,
  forwardRef,
  isValidElement,
  type PointerEvent,
  useRef,
  useSyncExternalStore,
} from 'react'

import { mergeRefs } from '../../../icons/helpers/merge-refs.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useSeen } from '../../internal/helpers/use-seen.js'

import type { GuideFrameCellProps, GuideFrameProps } from './types.js'

import './guide-frame.css'

export type { GuideFrameCellProps, GuideFrameProps } from './types.js'

const narrow = '(max-width: 40rem)'

function watchNarrow(changed: () => void): () => void {
  const query = typeof window.matchMedia === 'function' ? window.matchMedia(narrow) : undefined
  query?.addEventListener('change', changed)

  return () => {
    query?.removeEventListener('change', changed)
  }
}

const isNarrow = (): boolean =>
  typeof window.matchMedia === 'function' && window.matchMedia(narrow).matches

/** Lights the marks within reach of the pointer. Written to them, so nothing renders again. */
function light(frame: HTMLElement, event: PointerEvent | null): void {
  for (const mark of frame.querySelectorAll<HTMLElement>(':scope > .m4x-guide-frame__mark')) {
    const box = mark.getBoundingClientRect()
    const near = event !== null && Math.hypot(event.clientX - box.x, event.clientY - box.y) < 110
    mark.toggleAttribute('data-lit', near)
  }
}

const GuideFrameCell = forwardRef<HTMLDivElement, GuideFrameCellProps>(function GuideFrameCell(
  { className, ...props },
  ref,
) {
  return <div {...props} ref={ref} className={classNames('m4x-guide-frame__cell', className)} />
})

const GuideFrameRoot = forwardRef<HTMLDivElement, GuideFrameProps>(function GuideFrameRoot(
  {
    columns = 1,
    extend = 32,
    markers = 'square',
    animate = 'none',
    interactive = false,
    children,
    className,
    style,
    onPointerMove,
    onPointerLeave,
    ...props
  },
  ref,
) {
  const node = useRef<HTMLDivElement>(null)
  const seen = useSeen(node)
  const stacked = useSyncExternalStore(watchNarrow, isNarrow, () => false)
  const items = Children.toArray(children)
  const hasCells = items.some((item) => isValidElement(item) && item.type === GuideFrameCell)
  const across = stacked || !hasCells ? 1 : columns
  // shortcut: every cell takes one place; count spans if cells ever need them.
  const down = hasCells ? Math.ceil(items.length / across) : 1
  // One line before each column and row, and one after the last.
  const verticals = Array.from({ length: across + 1 }, (_, index) => index)
  const horizontals = Array.from({ length: down + 1 }, (_, index) => index)
  const place = (line: number, count: number): { start: number; end: boolean } => ({
    start: Math.min(line, count - 1) + 1,
    end: line === count,
  })

  return (
    <div
      {...props}
      ref={mergeRefs(node, ref)}
      className={classNames('m4x-guide-frame', className)}
      data-animate={animate === 'none' ? undefined : animate}
      data-seen={seen ? '' : undefined}
      style={
        {
          '--_extend': `${String(extend)}px`,
          gridTemplateColumns: `repeat(${String(across)}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${String(down)}, auto)`,
          ...style,
        } as CSSProperties
      }
      onPointerMove={(event) => {
        onPointerMove?.(event)

        if (interactive) {
          light(event.currentTarget, event)
        }
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        light(event.currentTarget, null)
      }}
    >
      {hasCells ? children : <GuideFrameCell>{children}</GuideFrameCell>}
      {verticals.map((line) => {
        const at = place(line, across)

        return (
          <span
            key={`v${String(line)}`}
            aria-hidden="true"
            className="m4x-guide-frame__line m4x-guide-frame__line--vertical"
            data-end={at.end ? '' : undefined}
            style={{ gridColumnStart: at.start, gridRow: '1 / -1' }}
          />
        )
      })}
      {horizontals.map((line) => {
        const at = place(line, down)

        return (
          <span
            key={`h${String(line)}`}
            aria-hidden="true"
            className="m4x-guide-frame__line m4x-guide-frame__line--horizontal"
            data-end={at.end ? '' : undefined}
            style={{ gridRowStart: at.start, gridColumn: '1 / -1' }}
          />
        )
      })}
      {markers !== 'none' &&
        horizontals.flatMap((row) =>
          verticals.map((column) => {
            const x = place(column, across)
            const y = place(row, down)

            return (
              <span
                key={`m${String(row)}-${String(column)}`}
                aria-hidden="true"
                className={`m4x-guide-frame__mark m4x-guide-frame__mark--${markers}`}
                data-end-x={x.end ? '' : undefined}
                data-end-y={y.end ? '' : undefined}
                style={{ gridColumnStart: x.start, gridRowStart: y.start }}
              />
            )
          }),
        )}
    </div>
  )
})

/**
 * Guide lines around content, as on a drawing board: hairlines that run past the block, with a mark
 * where they cross. Give it `GuideFrame.Cell`s and `columns` for a grid that shares its lines.
 */
export const GuideFrame = Object.assign(GuideFrameRoot, {
  /** One place of the grid. */
  Cell: GuideFrameCell,
})
