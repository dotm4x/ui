import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area'
import {
  type CSSProperties,
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
  useCallback,
  useRef,
} from 'react'

import { useScrollBlur } from './use-scroll-blur.js'

import './scroll-area.css'

export type TScrollAreaOrientation = 'vertical' | 'horizontal' | 'both'

/** Controls which custom scrollbar orientations are displayed. */
export type TScrollAreaScrollbar = 'none' | 'vertical' | 'horizontal' | 'both' | 'auto'

/**
 * `none` shows no edge indicator, `fade` fades the content at edges with hidden content,
 * and `blur` fades them too, while each item blurs and shrinks as it nears one.
 */
export type TScrollAreaEdgeEffect = 'none' | 'fade' | 'blur'

export type TScrollAreaProps = Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'style'> & {
  /**
   * Axes that can scroll. Overflow on the other axis is clipped. Defaults to `vertical`.
   * @default `'vertical'`
   */
  orientation?: TScrollAreaOrientation | undefined
  /**
   * Which custom scrollbar orientations to show. Defaults to `none`.
   * Orientation options are limited to the axes enabled by `orientation`.
   * `auto` shows those bars on hover or while scrolling; legacy `visible` shows
   * both enabled axes and `hidden` is equivalent to `none`.
   * @default `'none'`
   */
  scrollbar?: TScrollAreaScrollbar | undefined
  /**
   * Edge indicator for the sides that have hidden content in the scroll direction. Defaults to `none`.
   * @default `'none'`
   */
  edgeEffect?: TScrollAreaEdgeEffect | undefined
  /**
   * Length of the edge effect, such as `"24px"`. Defaults to `24px`, or `40px` for `blur`.
   * @default `'24px'`
   */
  edgeEffectSize?: string | undefined
  /** Applied to the root wrapper. */
  className?: string | undefined
  /** Applied to the root wrapper. */
  style?: CSSProperties | undefined
  /**
   * The scrolling content.
   */
  children?: ReactNode | undefined
}

/**
 * A native scrollable region with optional custom scrollbars.
 * `className` and `style` apply to the root wrapper.
 * All other HTML attributes and the ref apply to the viewport, which becomes
 * keyboard-focusable when content overflows.
 */
export const ScrollArea = forwardRef<HTMLDivElement, TScrollAreaProps>(function ScrollArea(
  {
    orientation = 'vertical',
    scrollbar = 'none',
    edgeEffect,
    edgeEffectSize,
    className,
    style,
    children,
    ...viewportProps
  },
  ref,
) {
  const verticalAxis = orientation !== 'horizontal'
  const horizontalAxis = orientation !== 'vertical'
  const scrollbarMode = scrollbar
  const showVerticalScrollbar =
    verticalAxis &&
    (scrollbarMode === 'vertical' || scrollbarMode === 'both' || scrollbarMode === 'auto')
  const showHorizontalScrollbar =
    horizontalAxis &&
    (scrollbarMode === 'horizontal' || scrollbarMode === 'both' || scrollbarMode === 'auto')
  const resolvedEdgeEffect: TScrollAreaEdgeEffect = edgeEffect ?? 'none'

  const viewport = useRef<HTMLDivElement>(null)
  const setViewport = useCallback(
    (element: HTMLDivElement | null) => {
      viewport.current = element

      if (typeof ref === 'function') {
        ref(element)
      } else if (ref) {
        ref.current = element
      }
    },
    [ref],
  )
  useScrollBlur(viewport, resolvedEdgeEffect === 'blur')

  const rootClassName = [
    'frontier-scroll-area',
    scrollbarMode === 'auto' && 'frontier-scroll-area--auto-scrollbar',
    resolvedEdgeEffect !== 'none' && `frontier-scroll-area--${resolvedEdgeEffect}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')
  const rootStyle: CSSProperties = {
    ...style,
    ...(edgeEffectSize === undefined ? {} : { '--_scroll-area-edge-size': edgeEffectSize }),
  }
  // An axis it does not scroll is left to what surrounds it, so the wheel still moves the page.
  const viewportStyle: CSSProperties = {
    ...(verticalAxis ? {} : { overflowY: 'hidden', overscrollBehaviorY: 'auto' }),
    ...(horizontalAxis ? {} : { overflowX: 'hidden', overscrollBehaviorX: 'auto' }),
  }

  return (
    <BaseScrollArea.Root className={rootClassName} style={rootStyle}>
      <BaseScrollArea.Viewport
        ref={setViewport}
        className="frontier-scroll-area__viewport"
        style={viewportStyle}
        {...viewportProps}
      >
        <BaseScrollArea.Content
          className={
            horizontalAxis
              ? 'frontier-scroll-area__content'
              : 'frontier-scroll-area__content frontier-scroll-area__content--vertical'
          }
          style={horizontalAxis ? undefined : { minWidth: '100%' }}
        >
          {children}
        </BaseScrollArea.Content>
      </BaseScrollArea.Viewport>

      {showVerticalScrollbar && (
        <BaseScrollArea.Scrollbar
          orientation="vertical"
          className="frontier-scroll-area__scrollbar frontier-scroll-area__scrollbar--vertical"
        >
          <BaseScrollArea.Thumb className="frontier-scroll-area__thumb" />
        </BaseScrollArea.Scrollbar>
      )}

      {showHorizontalScrollbar && (
        <BaseScrollArea.Scrollbar
          orientation="horizontal"
          className="frontier-scroll-area__scrollbar frontier-scroll-area__scrollbar--horizontal"
        >
          <BaseScrollArea.Thumb className="frontier-scroll-area__thumb" />
        </BaseScrollArea.Scrollbar>
      )}

      {showVerticalScrollbar && showHorizontalScrollbar && (
        <BaseScrollArea.Corner className="frontier-scroll-area__corner" />
      )}
    </BaseScrollArea.Root>
  )
})
