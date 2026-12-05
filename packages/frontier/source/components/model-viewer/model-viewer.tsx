import { useReducedMotion } from 'motion/react'
import {
  createElement,
  forwardRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
  useEffect,
  useRef,
  useState,
} from 'react'

import { Box, Maximize, Minus, MorphIcon, Plus, RotateCcw, X } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { portalContainerContext } from '../../internal/helpers/portal-container.js'
import { Button } from '../button/index.js'
import { Progress } from '../progress/index.js'
import { SegmentedControl } from '../segmented-control/index.js'
import { Tooltip } from '../tooltip/index.js'

import { afterFrames, fly, getFlight, type PictureOptions, takePicture } from './helpers/flight.js'
import { Hotspot } from './parts/hotspot.js'
import type { ModelViewerLabels, ModelViewerProps } from './types.js'

import './model-viewer.css'

const defaultLabels: ModelViewerLabels = {
  ar: 'View in your space',
  collapse: 'Close full view',
  error: 'This model could not be shown.',
  expand: 'Open full view',
  loading: 'Loading the model',
  reset: 'Reset the view',
  variants: 'Variant',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
}

const startOrbit = '0deg 75deg 105%'

/** The parts of the `<model-viewer>` element that are used here. */
interface ViewerElement extends HTMLElement {
  cameraOrbit: string
  cameraTarget: string
  fieldOfView: string
  availableVariants?: string[]
  positionAndNormalFromPoint?: (x: number, y: number) => object | null
  toBlob?: (options: PictureOptions) => Promise<Blob>
  requestUpdate?: (name: string, previous: string) => void
  resetTurntableRotation?: () => void
  zoom?: (steps: number) => void
}

interface ControlProps {
  children: React.ReactNode
  label: string
  onClick: () => void
}

function Control({ children, label, onClick }: ControlProps): React.ReactElement {
  return (
    <Tooltip content={label}>
      <Button
        className="frontier-model-viewer__button"
        variant="ghost"
        size="icon-small"
        aria-label={label}
        onClick={onClick}
      >
        {children}
      </Button>
    </Tooltip>
  )
}

const Viewer = forwardRef<HTMLDivElement, ModelViewerProps>(function ModelViewer(
  {
    alt,
    appearance = 'surface',
    ar = false,
    autoRotate = false,
    cameraOrbit = startOrbit,
    children,
    className,
    controls: controlsProp,
    disableZoom = false,
    expandOnClick: expandOnClickProp,
    exposure = 1,
    iosSrc,
    labels,
    onError,
    onLoad,
    onMaterialVariantChange,
    defaultMaterialVariant,
    poster,
    shadowIntensity = 1,
    src,
    materialVariant,
    ...props
  },
  ref,
) {
  const text = { ...defaultLabels, ...labels }
  const plain = appearance === 'plain'
  const controls = controlsProp ?? !plain
  const expandOnClick = expandOnClickProp ?? plain
  const [element, setElement] = useState<ViewerElement | null>(null)
  const [dialog, setDialog] = useState<HTMLDialogElement | null>(null)
  const [state, setState] = useState({ src, progress: 0, status: 'loading' })
  const [variants, setVariants] = useState<readonly string[]>([])
  const [uncontrolledVariant, setUncontrolledVariant] = useState<string | undefined>(
    defaultMaterialVariant,
  )
  const [expanded, setExpanded] = useState(false)
  const callbacks = useRef({ onError, onLoad })
  const opener = useRef<Element | null>(null)
  const frame = useRef<HTMLDivElement | null>(null)
  // Opening or closing: the next press waits for it to end.
  const moving = useRef(false)
  const pressed = useRef<{ x: number; y: number } | null>(null)
  const reduceMotion = useReducedMotion()
  const [leaving, setLeaving] = useState(false)
  // A new model starts loading again.
  const model = state.src === src ? state : { src, progress: 0, status: 'loading' }
  const selected = materialVariant ?? uncontrolledVariant ?? variants[0]
  // In the page a plain viewer leaves the wheel to the page.
  const quiet = plain && !expanded
  const zoomLocked = disableZoom || quiet

  callbacks.current = { onError, onLoad }

  useEffect(() => {
    if (!element) {
      return undefined
    }

    const progress = (event: Event) => {
      const total = (event as CustomEvent<{ totalProgress: number }>).detail.totalProgress

      setState((current) => ({
        src,
        progress: total,
        status: current.src === src ? current.status : 'loading',
      }))
    }

    const loaded = () => {
      setState({ src, progress: 1, status: 'ready' })
      setVariants(element.availableVariants ?? [])
      callbacks.current.onLoad?.()
    }

    const failed = () => {
      setState({ src, progress: 0, status: 'error' })
      callbacks.current.onError?.()
    }

    element.addEventListener('progress', progress)
    element.addEventListener('load', loaded)
    element.addEventListener('error', failed)
    // The viewer is large and needs a browser, so it arrives only where one is shown.
    import('@google/model-viewer').catch(failed)

    return () => {
      element.removeEventListener('progress', progress)
      element.removeEventListener('load', loaded)
      element.removeEventListener('error', failed)
    }
  }, [element, src])

  /** A picture of the model over it, which hides the viewer while it changes size. */
  const cover = async (viewer: ViewerElement, stage: HTMLDialogElement) => {
    const picture = await takePicture(viewer).catch(() => undefined)

    if (!picture) {
      return undefined
    }

    picture.className = 'frontier-model-viewer__picture'
    stage.append(picture)
    viewer.style.opacity = '0'

    return {
      aspect: picture.naturalWidth / picture.naturalHeight,
      element: picture,
      remove: () => {
        viewer.style.opacity = ''
        picture.remove()
        URL.revokeObjectURL(picture.src)
      },
    }
  }

  // A modal dialog traps focus and covers the page without loading the model again.
  const enter = async () => {
    if (!dialog) {
      return
    }

    opener.current = document.activeElement
    const from = element?.getBoundingClientRect()
    const picture = element && !reduceMotion ? await cover(element, dialog) : undefined

    dialog.close()
    dialog.showModal()
    setExpanded(true)

    if (!element || !from || reduceMotion) {
      return
    }

    const flight = getFlight(from, element.getBoundingClientRect(), picture?.aspect)

    if (picture) {
      // The picture waits where the model was until the viewer has drawn at its new size.
      picture.element.style.transform = flight
      await afterFrames(3)
    }

    // The model flies from its place in the page to the middle of the screen.
    const flown = fly(element, [flight, 'none'], 'enter')
    picture?.remove()
    await flown
  }

  const settle = () => {
    if (!dialog) {
      return
    }

    setLeaving(false)
    dialog.close()
    dialog.show()
    setExpanded(false)

    // Showing a dialog moves focus to its start; it goes back to where it was.
    if (opener.current instanceof HTMLElement) {
      opener.current.focus()
    }
  }

  const leave = async () => {
    const place = frame.current

    if (!element || !dialog || !place || reduceMotion) {
      settle()
      return
    }

    setLeaving(true)

    // The picture flies back, and covers the model until it is drawn at its size again.
    const picture = await cover(element, dialog)
    const flight = getFlight(
      place.getBoundingClientRect(),
      element.getBoundingClientRect(),
      picture?.aspect,
    )
    const animation = await fly(picture?.element ?? element, ['none', flight], 'exit')
    // The view is put back before the movement is let go, so nothing jumps.
    settle()
    animation?.cancel()

    if (picture) {
      await afterFrames(3)
      picture.remove()
    }
  }

  const move = (motion: () => Promise<void>, recover: () => void) => {
    if (moving.current) {
      return
    }

    moving.current = true
    void motion()
      .catch(recover)
      .finally(() => {
        moving.current = false
      })
  }

  const expand = () => {
    move(enter, () => undefined)
  }

  const collapse = () => {
    move(leave, settle)
  }

  const reset = () => {
    if (!element) {
      return
    }

    const view = {
      cameraOrbit,
      cameraTarget: 'auto auto auto',
      fieldOfView: 'auto',
    }

    for (const [name, value] of Object.entries(view)) {
      Object.assign(element, { [name]: value })
      // The camera moved but the value did not change, so the viewer is told to apply it.
      element.requestUpdate?.(name, '')
    }

    element.resetTurntableRotation?.()
  }

  return (
    <div
      {...props}
      ref={(node) => {
        frame.current = node

        if (typeof ref === 'function') {
          ref(node)
        } else if (ref) {
          ref.current = node
        }
      }}
      className={classNames('frontier-model-viewer', className)}
      data-appearance={appearance}
      data-expand-on-click={expandOnClick || undefined}
    >
      <dialog
        ref={setDialog}
        className="frontier-model-viewer__stage"
        // Inline it is part of the page; only the full view is a dialog.
        role={expanded ? undefined : 'group'}
        aria-label={alt}
        open
        data-expanded={expanded || undefined}
        data-leaving={leaving || undefined}
        onCancel={(event) => {
          event.preventDefault()
          collapse()
        }}
        onPointerDown={(event) => {
          pressed.current = { x: event.clientX, y: event.clientY }
        }}
        onClick={(event) => {
          const start = pressed.current
          const dragged =
            start !== null && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 4

          if (dragged) {
            return
          }

          if (!expanded) {
            // Hotspots and buttons are their own targets; only the model itself opens.
            if (expandOnClick && event.target === element && model.status === 'ready') {
              expand()
            }

            return
          }

          // A click beside the model closes the view, as it does around a zoomed image.
          const beside =
            event.target === dialog ||
            (event.target === element &&
              element.positionAndNormalFromPoint?.(event.clientX, event.clientY) === null)

          if (beside) {
            collapse()
          }
        }}
      >
        <portalContainerContext.Provider value={expanded ? dialog : null}>
          {createElement(
            'model-viewer',
            {
              ref: setElement,
              class: 'frontier-model-viewer__model',
              src,
              alt,
              poster,
              ar: ar || undefined,
              exposure,
              // The attributes of the viewer are dashed.
              ...Object.fromEntries([
                ['camera-controls', true],
                ['touch-action', 'pan-y'],
                ['camera-orbit', cameraOrbit],
                ['auto-rotate', autoRotate || undefined],
                ['disable-zoom', zoomLocked || undefined],
                // A tap recentres the camera: not where a click opens the view or closes it.
                ['disable-tap', expandOnClick || expanded || undefined],
                ['interaction-prompt', quiet ? 'none' : 'auto'],
                ['ar-modes', ar ? 'webxr scene-viewer quick-look' : undefined],
                ['ios-src', iosSrc],
                ['shadow-intensity', shadowIntensity],
                ['variant-name', selected],
              ]),
            },
            // An element in this slot replaces the progress bar of the viewer.
            <span key="progress" slot="progress-bar" />,
            ar && (
              <Button
                key="ar"
                slot="ar-button"
                className="frontier-model-viewer__ar"
                variant="secondary"
                size="small"
              >
                <Box />
                {text.ar}
              </Button>
            ),
            children,
          )}
          {model.status === 'loading' && (
            <div className="frontier-model-viewer__loading">
              {poster !== undefined && <img src={poster} alt="" />}
              <Progress
                aria-label={text.loading}
                value={Math.round(model.progress * 100)}
                size="small"
              />
            </div>
          )}
          {model.status === 'error' && (
            <div className="frontier-model-viewer__error" role="alert">
              {text.error}
            </div>
          )}
          {variants.length > 1 && (controls || expanded) && (
            <SegmentedControl
              className="frontier-model-viewer__variants"
              aria-label={text.variants}
              size="small"
              value={selected ?? ''}
              onValueChange={(next) => {
                setUncontrolledVariant(next)
                onMaterialVariantChange?.(next)
              }}
            >
              {variants
                .map((name) => ({ value: name, label: name }))
                .map(({ label, ...option }) => (
                  <SegmentedControl.Item key={option.value} {...option}>
                    {label}
                  </SegmentedControl.Item>
                ))}
            </SegmentedControl>
          )}
          {expandOnClick && !controls && !expanded && model.status === 'ready' && (
            // The way to the full view for the keyboard, shown while it has focus.
            <div className="frontier-model-viewer__keyboard">
              <Control label={text.expand} onClick={expand}>
                <Maximize />
              </Control>
            </div>
          )}
          {(controls || expanded) && model.status === 'ready' && (
            <div className="frontier-model-viewer__controls">
              {!zoomLocked && (
                <>
                  <Control
                    label={text.zoomIn}
                    onClick={() => {
                      element?.zoom?.(3)
                    }}
                  >
                    <Plus />
                  </Control>
                  <Control
                    label={text.zoomOut}
                    onClick={() => {
                      element?.zoom?.(-3)
                    }}
                  >
                    <Minus />
                  </Control>
                </>
              )}
              <Control label={text.reset} onClick={reset}>
                <RotateCcw />
              </Control>
              <Control
                label={expanded ? text.collapse : text.expand}
                onClick={expanded ? collapse : expand}
              >
                <MorphIcon icon={expanded ? X : Maximize} />
              </Control>
            </div>
          )}
        </portalContainerContext.Provider>
      </dialog>
    </div>
  )
})

export interface ModelViewerComponent extends ForwardRefExoticComponent<
  ModelViewerProps & RefAttributes<HTMLDivElement>
> {
  /** A point on the model that people press to learn about it. */
  Hotspot: typeof Hotspot
}

/**
 * A 3D model people turn, zoom, and open in full view, with hotspots, material
 * variants, and AR. It loads `<model-viewer>` when first shown. It forwards its
 * ref to the outer element.
 */
export const ModelViewer: ModelViewerComponent = Object.assign(Viewer, { Hotspot })
