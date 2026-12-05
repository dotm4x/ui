import { Popover as BasePopover } from '@base-ui/react/popover'
import { useReducedMotion } from 'motion/react'
import {
  Children,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type { CssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import {
  type FloatingAlign,
  FloatingPopup,
  type FloatingSide,
} from '../../internal/primitives/floating-popup/floating-popup.js'
import { Button } from '../button/button.js'

import { type TourTarget, useStepTarget } from './hooks/use-step-target.js'

import '../../internal/styles/floating-surface.css'
import '../../internal/styles/visually-hidden.css'
import './tour.css'

export type { TourTarget } from './hooks/use-step-target.js'

/** Props for `Tour.Step`, one stop of a tour. */
export interface TourStepProps {
  /** Heading of the card. */
  title: ReactNode
  /**
   * How the card lines up with the element. Defaults to `center`.
   * @default `'center'`
   */
  align?: FloatingAlign | undefined
  /** What the step explains. */
  children?: ReactNode | undefined
  /**
   * Side of the element where the card goes. Defaults to `bottom`.
   * @default `'bottom'`
   */
  side?: FloatingSide | undefined
  /** The element to light up. Without one, the card goes in the middle of the screen. */
  target?: TourTarget | undefined
}

/** Texts of the card, to write it in another language. */
export interface TourLabels {
  back: string
  finish: string
  next: string
  progress: (step: number, total: number) => string
  skip: string
}

/** Props for a guided tour of the page. */
export interface TourProps {
  /** The stops in order, as `Tour.Step` elements, directly or in a list. */
  children?: ReactNode | undefined
  /** Class of the card. */
  className?: string | undefined
  /**
   * Whether the tour starts open, in uncontrolled mode.
   * @default `false`
   */
  defaultOpen?: boolean | undefined
  /**
   * Step where the tour starts, from 0, in uncontrolled mode.
   * @default `0`
   */
  defaultStep?: number | undefined
  /**
   * `back`, `next`, `finish`, `skip`, and `progress`.
   * @default In English
   */
  labels?: Partial<TourLabels> | undefined
  /** Called when people leave the last step with its button. */
  onFinish?: (() => void) | undefined
  /** Called when the tour asks to open or to close. */
  onOpenChange?: ((open: boolean) => void) | undefined
  /** Called with the step that the tour moves to. */
  onStepChange?: ((step: number) => void) | undefined
  /** Whether the tour is open, in controlled mode. */
  open?: boolean | undefined
  /**
   * Room in pixels between the element and the edge of the light. Defaults to `8`.
   * @default `8`
   */
  spotlightPadding?: number | undefined
  /** Current step, from 0, in controlled mode. */
  step?: number | undefined
}

/** One stop of the tour. The tour reads its props and draws it. */
function TourStep(_props: TourStepProps): null {
  return null
}

/** The stops that the `Step` children declare, also inside lists and fragments. */
function readSteps(children: ReactNode): TourStepProps[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<TourStepProps>(child)) {
      return []
    }

    if (child.type === Fragment) {
      return readSteps(child.props.children)
    }

    return child.type === TourStep ? [child.props] : []
  })
}

const defaultLabels: TourLabels = {
  back: 'Back',
  finish: 'Done',
  next: 'Next',
  progress: (step, total) => `Step ${String(step)} of ${String(total)}`,
  skip: 'Skip tour',
}

/** Space between the light and the card. */
const cardGap = 12

/** Time for the card of a step to leave before the next one comes in: `--frontier-duration-exit`. */
const cardExit = 240

/**
 * Guides people through parts of the page, one at a time: it dims everything but the element of the
 * step and shows a card beside it. They go on and back with its buttons, and leave with Skip or
 * Escape. While it is open, the rest of the page cannot be used.
 */
function TourRoot({
  className,
  defaultOpen = false,
  defaultStep = 0,
  labels,
  onFinish,
  onOpenChange,
  onStepChange,
  open,
  spotlightPadding = 8,
  step,
  children,
}: TourProps): ReactElement | null {
  const steps = useMemo(() => readSteps(children), [children])
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const [internalStep, setInternalStep] = useState(defaultStep)
  const nextRef = useRef<HTMLButtonElement>(null)
  const index = Math.min(Math.max(step ?? internalStep, 0), Math.max(steps.length - 1, 0))
  const current = steps[index]
  const shown = (open ?? internalOpen) && current !== undefined
  const { box, element } = useStepTarget(current?.target, shown)
  const texts = { ...defaultLabels, ...labels }
  const reduceMotion = useReducedMotion()
  // The card stays on its step and by its element while it leaves, then comes in at the new one.
  const [card, setCard] = useState({ element, index })
  const leaving = shown && card.index !== index
  const cardStep = steps[card.index] ?? current
  const first = card.index === 0
  const last = card.index === steps.length - 1

  if (!leaving && (card.index !== index || card.element !== element)) {
    setCard({ element, index })
  }

  useEffect(() => {
    if (!leaving) {
      return undefined
    }

    const timeout = setTimeout(
      () => {
        setCard({ element, index })
      },
      reduceMotion ? 0 : cardExit,
    )

    return () => {
      clearTimeout(timeout)
    }
  }, [element, index, leaving, reduceMotion])

  // The button that had the focus may be gone in the new step, as Back is in the first one.
  useEffect(() => {
    if (shown) {
      nextRef.current?.focus()
    }
  }, [card.index, shown])

  if (current === undefined || cardStep === undefined) {
    return null
  }

  function close(): void {
    if (open === undefined) {
      setInternalOpen(false)
    }

    onOpenChange?.(false)
  }

  function go(next: number): void {
    // A second press while the card leaves would skip a step that nobody saw.
    if (leaving) {
      return
    }

    if (step === undefined) {
      setInternalStep(next)
    }

    onStepChange?.(next)
  }

  const light: CssCustomProperties = box
    ? {
        '--_tour-x': `${String(box.x - spotlightPadding)}px`,
        '--_tour-y': `${String(box.y - spotlightPadding)}px`,
        '--_tour-width': `${String(box.width + spotlightPadding * 2)}px`,
        '--_tour-height': `${String(box.height + spotlightPadding * 2)}px`,
      }
    : {}

  return (
    <BasePopover.Root
      modal
      open={shown}
      onOpenChange={(next, details) => {
        // Only Escape closes it from outside the card: a press elsewhere must not lose the tour.
        if (!next && details.reason === 'escape-key') {
          close()
        }
      }}
      onOpenChangeComplete={(next) => {
        // Once the card is gone, so that it does not change while it fades: start over next time.
        if (!next && step === undefined) {
          setInternalStep(defaultStep)
        }
      }}
    >
      <BasePopover.Portal>
        <BasePopover.Backdrop
          aria-hidden="true"
          className="frontier-tour__spotlight"
          data-empty={box === null || undefined}
          style={light}
        />
      </BasePopover.Portal>
      <FloatingPopup
        Portal={BasePopover.Portal}
        Positioner={BasePopover.Positioner}
        Popup={BasePopover.Popup}
        placement={{
          align: cardStep.align ?? 'center',
          side: cardStep.side ?? 'bottom',
          sideOffset: spotlightPadding + cardGap,
        }}
        positionerClassName={classNames(
          'frontier-tour__positioner',
          card.element === null && 'frontier-tour__positioner--centered',
        )}
        positionerProps={{ anchor: card.element, collisionPadding: cardGap }}
        popupProps={{
          className: classNames(
            'frontier-tour',
            leaving && 'frontier-tour--leaving',
            'frontier-floating-surface',
            className,
          ),
          initialFocus: nextRef,
          children: (
            <>
              <div aria-live="polite">
                <div className="frontier-tour__body">
                  <BasePopover.Title className="frontier-tour__title">
                    {cardStep.title}
                  </BasePopover.Title>
                  {cardStep.children && (
                    <BasePopover.Description className="frontier-tour__description">
                      {cardStep.children}
                    </BasePopover.Description>
                  )}
                </div>
              </div>
              <div className="frontier-tour__progress">
                <span aria-hidden="true" className="frontier-tour__dots">
                  {steps.map((_, position) => (
                    <span
                      key={position}
                      className="frontier-tour__dot"
                      data-current={position === card.index || undefined}
                    />
                  ))}
                </span>
                <span className="frontier-visually-hidden">
                  {texts.progress(card.index + 1, steps.length)}
                </span>
              </div>
              <div className="frontier-tour__actions">
                {!last && (
                  <Button
                    className="frontier-tour__skip"
                    size="small"
                    variant="ghost"
                    onClick={close}
                  >
                    {texts.skip}
                  </Button>
                )}
                {!first && (
                  <Button
                    size="small"
                    variant="outline"
                    onClick={() => {
                      go(index - 1)
                    }}
                  >
                    {texts.back}
                  </Button>
                )}
                <Button
                  ref={nextRef}
                  size="small"
                  onClick={() => {
                    if (last && !leaving) {
                      onFinish?.()
                      close()
                    } else {
                      go(index + 1)
                    }
                  }}
                >
                  {last ? texts.finish : texts.next}
                </Button>
              </div>
            </>
          ),
        }}
      />
    </BasePopover.Root>
  )
}

/** A guided walk through the page: it lights up one element at a time and explains it. */
export const Tour = Object.assign(TourRoot, {
  /** One stop of the tour. */
  Step: TourStep,
})
