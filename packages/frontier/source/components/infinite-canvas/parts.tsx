'use client'

import { forwardRef, type HTMLAttributes } from 'react'

import { Maximize, Minus, Plus } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { Button } from '../button/index.js'
import { Toolbar } from '../toolbar/index.js'

import { useCanvasContext } from './context.js'
import type { TInfiniteCanvasBackgroundProps, TInfiniteCanvasControlsProps } from './types.js'

export const InfiniteCanvasContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function InfiniteCanvasContent({ className, style, ...props }, ref) {
    const { content, view } = useCanvasContext()

    return (
      <div
        {...props}
        ref={(node) => {
          content.current = node

          if (typeof ref === 'function') {
            ref(node)
          } else if (ref) {
            ref.current = node
          }
        }}
        className={classNames('frontier-infinite-canvas__content', className)}
        style={{
          ...style,
          transform: `translate(${String(view.x)}px, ${String(view.y)}px) scale(${String(view.zoom)})`,
        }}
      />
    )
  },
)

export const InfiniteCanvasBackground = forwardRef<HTMLDivElement, TInfiniteCanvasBackgroundProps>(
  function InfiniteCanvasBackground(
    { variant = 'dots', gap = 20, className, style, ...props },
    ref,
  ) {
    const { view } = useCanvasContext()
    // Zoomed far out the marks would merge into a gray sheet, so they are spaced out again.
    let size = gap * view.zoom

    while (size > 0 && size < gap / 2) {
      size *= 2
    }

    return (
      <div
        aria-hidden="true"
        {...props}
        ref={ref}
        className={classNames(
          'frontier-infinite-canvas__background',
          `frontier-infinite-canvas__background--${variant}`,
          className,
        )}
        style={{
          ...style,
          backgroundPosition: `${String(view.x)}px ${String(view.y)}px`,
          backgroundSize: `${String(size)}px ${String(size)}px`,
        }}
      />
    )
  },
)

export const InfiniteCanvasControls = forwardRef<HTMLDivElement, TInfiniteCanvasControlsProps>(
  function InfiniteCanvasControls(
    { position = 'bottom-right', className, children, ...props },
    ref,
  ) {
    const { view, zoomIn, zoomOut, zoomTo, fit } = useCanvasContext()
    const percent = `${String(Math.round(view.zoom * 100))}%`

    return (
      <div
        {...props}
        ref={ref}
        className={classNames(
          'frontier-infinite-canvas__controls',
          `frontier-infinite-canvas__controls--${position}`,
          className,
        )}
        // A press on a control is not a drag of the canvas.
        onPointerDown={(event) => {
          event.stopPropagation()
        }}
      >
        <Toolbar aria-label="Zoom">
          <Toolbar.Button
            aria-label="Zoom out"
            render={<Button size="icon-small" variant="ghost" />}
            onClick={zoomOut}
          >
            <Minus />
          </Toolbar.Button>
          <Toolbar.Button
            aria-label={`Zoom ${percent}, reset to 100%`}
            className="frontier-infinite-canvas__percent"
            render={<Button size="small" variant="ghost" />}
            onClick={() => {
              zoomTo(1)
            }}
          >
            {percent}
          </Toolbar.Button>
          <Toolbar.Button
            aria-label="Zoom in"
            render={<Button size="icon-small" variant="ghost" />}
            onClick={zoomIn}
          >
            <Plus />
          </Toolbar.Button>
          <Toolbar.Button
            aria-label="Fit to the canvas"
            render={<Button size="icon-small" variant="ghost" />}
            onClick={fit}
          >
            <Maximize />
          </Toolbar.Button>
          {children}
        </Toolbar>
      </div>
    )
  },
)
