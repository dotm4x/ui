import {
  forwardRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'

import { Minus, Plus } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import type { CssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import { getPressMoveProps } from '../../internal/helpers/press-move.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Slider } from '../slider/slider.js'

import {
  clamp,
  getCropArea,
  type ImageCropArea,
  type ImagePoint,
  type ImageSize,
} from './helpers/area.js'
import { messages } from './messages.js'

import '../../internal/styles/visually-hidden.css'
import './image-cropper.css'

export type { ImageCropArea } from './helpers/area.js'

/** Shape of the part that is kept. A circle is cut as the square around it. */
export type ImageCropperShape = 'circle' | 'rectangle'

/** Props for a frame where people choose which part of a picture to keep. */
export type ImageCropperProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Says what the picture shows. */
  alt: string
  /** Address of the picture. */
  src: string
  /**
   * Width of the frame divided by its height. Defaults to `1`.
   * @default `1`
   */
  aspect?: number | undefined
  /**
   * Zoom at the start, in uncontrolled mode. Defaults to `1`.
   * @default `1`
   */
  defaultZoom?: number | undefined
  /**
   * Keeps the picture and the zoom as they are.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Name of the frame for screen readers.
   * @default The word for `'Crop area'` in the language
   */
  frameLabel?: string | undefined
  /**
   * Tells screen reader users how to move the picture.
   * @default In English
   */
  instructions?: string | undefined
  /**
   * Largest zoom. Defaults to `3`.
   * @default `3`
   */
  maxZoom?: number | undefined
  /** Called with the part in the frame, in pixels of the picture, each time it changes. */
  onCropChange?: ((area: ImageCropArea) => void) | undefined
  /** Called with the zoom each time people change it. */
  onZoomChange?: ((zoom: number) => void) | undefined
  /**
   * Shape of the part that is kept. Defaults to `rectangle`.
   * @default `'rectangle'`
   */
  shape?: ImageCropperShape | undefined
  /**
   * Shows a slider for the zoom under the frame. Defaults to `true`.
   * @default `true`
   */
  showZoom?: boolean | undefined
  /** Zoom in controlled mode, from 1 to `maxZoom`. */
  zoom?: number | undefined
  /**
   * Name of the zoom slider.
   * @default The word for `'Zoom'` in the language
   */
  zoomLabel?: string | undefined
}

const keyStep = 0.02
const largeKeyStep = 0.1
const zoomStep = 0.1
const wheelSpeed = 0.002

const directions = new Map<string, ImagePoint>([
  ['ArrowDown', { x: 0, y: 1 }],
  ['ArrowLeft', { x: -1, y: 0 }],
  ['ArrowRight', { x: 1, y: 0 }],
  ['ArrowUp', { x: 0, y: -1 }],
])

function getDistance(points: readonly ImagePoint[]): number {
  const [first, second] = points

  return first && second ? Math.hypot(first.x - second.x, first.y - second.y) : 0
}

/**
 * Shows a picture in a frame that people move and zoom to choose the part to keep: they drag it,
 * pinch it, turn the wheel, or use the arrow keys and plus and minus. It reports that part in the
 * pixels of the picture, which `cropImage` cuts out. It forwards its ref to the outer element.
 */
export const ImageCropper = forwardRef<HTMLDivElement, ImageCropperProps>(function ImageCropper(
  {
    alt,
    aspect = 1,
    className,
    defaultZoom = 1,
    disabled = false,
    frameLabel: frameLabelProp,
    instructions: instructionsProp,
    maxZoom = 3,
    onCropChange,
    onZoomChange,
    shape = 'rectangle',
    showZoom = true,
    src,
    zoom,
    zoomLabel: zoomLabelProp,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const frameLabel = frameLabelProp ?? text.frame
  const instructions = instructionsProp ?? text.instructions
  const zoomLabel = zoomLabelProp ?? text.zoom

  const instructionsId = useId()
  const frameRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const pointers = useRef(new Map<number, ImagePoint>())
  const [loaded, setLoaded] = useState<(ImageSize & { src: string }) | null>(null)
  const [center, setCenter] = useState<ImagePoint | null>(null)
  const [internalZoom, setInternalZoom] = useState(defaultZoom)
  const currentZoom = clamp(zoom ?? internalZoom, 1, maxZoom)
  const image = loaded?.src === src ? loaded : null
  const area = image === null ? null : getCropArea(image, aspect, currentZoom, center)
  const zoomRef = useRef(currentZoom)
  const cropChangeRef = useRef(onCropChange)

  function measure(element: HTMLImageElement): void {
    if (element.naturalWidth > 0 && element.naturalHeight > 0) {
      setCenter(null)
      setLoaded({ height: element.naturalHeight, src, width: element.naturalWidth })
    }
  }

  function changeZoom(next: number): void {
    const bounded = clamp(next, 1, maxZoom)

    if (disabled || bounded === zoomRef.current) {
      return
    }

    zoomRef.current = bounded

    if (zoom === undefined) {
      setInternalZoom(bounded)
    }

    onZoomChange?.(bounded)
  }

  /** Moves the picture by a share of what the frame shows. */
  function movePicture(shareX: number, shareY: number): void {
    if (disabled || image === null) {
      return
    }

    setCenter((previous) => {
      const shown = getCropArea(image, aspect, zoomRef.current, previous)
      const next = getCropArea(image, aspect, zoomRef.current, {
        x: shown.x + shown.width / 2 - shareX * shown.width,
        y: shown.y + shown.height / 2 - shareY * shown.height,
      })

      return { x: next.x + next.width / 2, y: next.y + next.height / 2 }
    })
  }

  const changeZoomRef = useRef(changeZoom)

  useEffect(() => {
    zoomRef.current = currentZoom
    cropChangeRef.current = onCropChange
    changeZoomRef.current = changeZoom
  })

  useEffect(() => {
    const element = imageRef.current

    // A picture that was ready before React listened never reports that it loaded.
    if (element?.complete) {
      measure(element)
    }
    // Only a new picture needs another look.
  }, [src])

  useEffect(() => {
    const frame = frameRef.current

    function zoomWithWheel(event: WheelEvent): void {
      // The page must not scroll while the wheel zooms, which only a listener of our own can stop.
      event.preventDefault()
      changeZoomRef.current(zoomRef.current * Math.exp(-event.deltaY * wheelSpeed))
    }

    if (!disabled) {
      frame?.addEventListener('wheel', zoomWithWheel, { passive: false })
    }

    return () => {
      frame?.removeEventListener('wheel', zoomWithWheel)
    }
  }, [disabled])

  const { height, width, x, y } = area ?? {}

  useEffect(() => {
    if (height !== undefined && width !== undefined && x !== undefined && y !== undefined) {
      cropChangeRef.current?.({
        height: Math.round(height),
        width: Math.round(width),
        x: Math.round(x),
        y: Math.round(y),
      })
    }
  }, [height, width, x, y])

  function handlePointerMove(event: PointerEvent<HTMLDivElement>): void {
    const previous = pointers.current.get(event.pointerId)

    if (previous === undefined) {
      return
    }

    const before = getDistance([...pointers.current.values()])
    const point = { x: event.clientX, y: event.clientY }
    pointers.current.set(event.pointerId, point)

    if (pointers.current.size > 1) {
      if (before > 0) {
        changeZoom((zoomRef.current * getDistance([...pointers.current.values()])) / before)
      }

      return
    }

    const frame = event.currentTarget
    movePicture(
      (point.x - previous.x) / frame.clientWidth,
      (point.y - previous.y) / frame.clientHeight,
    )
  }

  function releasePointer(event: PointerEvent<HTMLDivElement>): void {
    pointers.current.delete(event.pointerId)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    const direction = directions.get(event.key)

    if (disabled || event.altKey || event.ctrlKey || event.metaKey) {
      return
    }

    if (direction) {
      const step = event.shiftKey ? largeKeyStep : keyStep
      event.preventDefault()
      movePicture(direction.x * step, direction.y * step)
    } else if (event.key === '+' || event.key === '=') {
      event.preventDefault()
      changeZoom(zoomRef.current + zoomStep)
    } else if (event.key === '-') {
      event.preventDefault()
      changeZoom(zoomRef.current - zoomStep)
    }
  }

  const frameStyle: CssCustomProperties = { '--_image-cropper-aspect': String(aspect) }

  return (
    <div
      {...props}
      ref={ref}
      className={classNames(
        'frontier-image-cropper',
        `frontier-image-cropper--${shape}`,
        className,
      )}
      data-disabled={disabled || undefined}
    >
      <div
        ref={frameRef}
        aria-describedby={instructionsId}
        aria-disabled={disabled || undefined}
        aria-label={frameLabel}
        className="frontier-image-cropper__frame"
        role="application"
        style={frameStyle}
        tabIndex={disabled ? -1 : 0}
        {...getPressMoveProps({})}
        onKeyDown={handleKeyDown}
        onPointerCancel={releasePointer}
        onPointerMove={handlePointerMove}
        onPointerUp={releasePointer}
        onPointerDown={(event) => {
          if (!disabled && event.button === 0) {
            event.currentTarget.setPointerCapture(event.pointerId)
            pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
          }
        }}
      >
        <img
          ref={imageRef}
          alt={alt}
          className="frontier-image-cropper__image"
          draggable={false}
          src={src}
          style={
            image && area
              ? {
                  height: `${String((image.height / area.height) * 100)}%`,
                  left: `${String((-area.x / area.width) * 100)}%`,
                  top: `${String((-area.y / area.height) * 100)}%`,
                  width: `${String((image.width / area.width) * 100)}%`,
                }
              : { visibility: 'hidden' }
          }
          onLoad={(event) => {
            measure(event.currentTarget)
          }}
        />
        <span aria-hidden="true" className="frontier-image-cropper__grid" />
        <span aria-hidden="true" className="frontier-image-cropper__mask" />
      </div>
      <span className="frontier-visually-hidden" id={instructionsId}>
        {instructions}
      </span>
      {showZoom && (
        <div className="frontier-image-cropper__zoom">
          <Minus aria-hidden="true" />
          <Slider
            aria-label={zoomLabel}
            disabled={disabled}
            formatValue={(value) => `${String(Math.round(value * 100))}%`}
            max={maxZoom}
            min={1}
            step={0.01}
            value={currentZoom}
            onValueChange={(value) => {
              if (typeof value === 'number') {
                changeZoom(value)
              }
            }}
          />
          <Plus aria-hidden="true" />
        </div>
      )}
    </div>
  )
})
