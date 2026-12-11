import {
  Children,
  forwardRef,
  isValidElement,
  type ReactElement,
  type RefObject,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'

import { Button } from '../../actions/button/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { PageStack, PageStackPage } from '../../internal/primitives/page-stack/page-stack.js'
import { Inline } from '../../layout/inline/index.js'
import { Heading } from '../../text/heading/index.js'
import { Dialog } from '../dialog/index.js'

import { messages } from './messages.js'
import type {
  WelcomeDialogContentProps,
  WelcomeDialogProps,
  WelcomeDialogStepProps,
} from './types.js'

import '../../internal/styles/visually-hidden.css'
import './welcome-dialog.css'

export type * from './types.js'

// Storage can be missing or refuse, as in private windows: the dialog then shows again next time.
function wasSeen(key: string): boolean {
  try {
    return window.localStorage.getItem(key) !== null
  } catch {
    return false
  }
}

function markSeen(key: string): void {
  try {
    window.localStorage.setItem(key, 'seen')
  } catch {
    // Nothing to remember it with.
  }
}

function Root({
  children,
  defaultOpen = false,
  onOpenChange,
  open,
  storageKey,
}: WelcomeDialogProps): ReactElement {
  const [own, setOwn] = useState(defaultOpen)

  // After the first render, so the server and the browser draw the same page.
  useEffect(() => {
    if (storageKey && !wasSeen(storageKey)) {
      setOwn(true)
    }
  }, [storageKey])

  return (
    <Dialog
      open={open ?? own}
      onOpenChange={(next) => {
        setOwn(next)

        if (!next && storageKey) {
          markSeen(storageKey)
        }

        onOpenChange?.(next)
      }}
    >
      {children}
    </Dialog>
  )
}

/** One screen of the welcome. `WelcomeDialog.Content` reads its props and draws it. */
function Step(_props: WelcomeDialogStepProps): null {
  return null
}

interface StepsProps {
  steps: readonly ReactElement<WelcomeDialogStepProps>[]
  id: string
  step: number
  onStepChange: (step: number) => void
  primaryRef: RefObject<HTMLButtonElement | null>
  onFinish: (() => void) | undefined
  onStartTour: (() => void) | undefined
}

function Steps({
  steps,
  id,
  step,
  onStepChange,
  primaryRef,
  onFinish,
  onStartTour,
}: StepsProps): ReactElement {
  const text = useMessages(messages)
  const root = useRef<HTMLDivElement>(null)
  const shown = useRef(step)
  const first = step === 0
  const last = step === steps.length - 1

  // Back leaves and the last button is another one: the focus must not fall out of the dialog.
  useEffect(() => {
    if (shown.current === step) {
      return
    }

    shown.current = step

    const active = document.activeElement

    if (!active || active === document.body || active.matches(':disabled')) {
      primaryRef.current?.focus()
    }
  }, [primaryRef, step])

  // Each opening starts at the first step.
  useEffect(
    () => () => {
      onStepChange(0)
    },
    [onStepChange],
  )

  return (
    <div className="m4x-welcome-dialog__layout" ref={root}>
      <PageStack
        className="m4x-welcome-dialog__steps"
        stack={steps.slice(0, step + 1).map((_, index) => `step-${String(index)}`)}
      >
        {steps.map((item, index) => (
          <PageStackPage
            className="m4x-welcome-dialog__step"
            data-media={item.props.media ? '' : undefined}
            id={`step-${String(index)}`}
            key={`step-${String(index)}`}
          >
            {item.props.media && (
              <div className="m4x-welcome-dialog__media">{item.props.media}</div>
            )}
            <div className="m4x-welcome-dialog__text">
              <Heading id={`${id}-${String(index)}`} level={2} size="medium">
                {item.props.title}
              </Heading>
              <div className="m4x-welcome-dialog__body">{item.props.children}</div>
            </div>
          </PageStackPage>
        ))}
      </PageStack>
      <Dialog.Footer className="m4x-welcome-dialog__footer">
        <Button
          disabled={first}
          onClick={() => {
            onStepChange(step - 1)
          }}
          variant="ghost"
        >
          {text.back}
        </Button>
        {steps.length > 1 && (
          <Inline gap={1} align="stretch" wrap={false}>
            <span className="m4x-visually-hidden" role="status">
              {text.progress(step + 1, steps.length)}
            </span>
            {steps.map((_, index) => (
              <span
                aria-hidden="true"
                className="m4x-welcome-dialog__dot"
                data-current={index === step ? '' : undefined}
                key={index}
              />
            ))}
          </Inline>
        )}
        <Inline align="stretch">
          {!last && <Dialog.Close variant="ghost">{text.skip}</Dialog.Close>}
          {last && onStartTour && (
            <Dialog.Close onClick={onStartTour} variant="outline">
              {text.tour}
            </Dialog.Close>
          )}
          {last ? (
            <Dialog.Close key="start" onClick={onFinish} ref={primaryRef} variant="primary">
              {text.start}
            </Dialog.Close>
          ) : (
            <Button
              key="next"
              onClick={() => {
                onStepChange(step + 1)
              }}
              ref={primaryRef}
            >
              {text.next}
            </Button>
          )}
        </Inline>
      </Dialog.Footer>
    </div>
  )
}

const Content = forwardRef<HTMLDivElement, WelcomeDialogContentProps>(function WelcomeDialogContent(
  { children, className, onFinish, onStartTour, size, ...props },
  ref,
) {
  const id = useId()
  const [step, setStep] = useState(0)
  const primary = useRef<HTMLButtonElement>(null)
  const steps = Children.toArray(children).filter((child) =>
    isValidElement<WelcomeDialogStepProps>(child),
  )
  const current = Math.min(step, steps.length - 1)
  const wide = steps.some((item) => Boolean(item.props.media))

  return (
    <Dialog.Content
      aria-labelledby={`${id}-${String(current)}`}
      initialFocus={primary}
      {...props}
      className={classNames('m4x-welcome-dialog', className)}
      ref={ref}
      size={size ?? (wide ? 'large' : 'small')}
    >
      <Steps
        id={id}
        onFinish={onFinish}
        onStartTour={onStartTour}
        onStepChange={setStep}
        primaryRef={primary}
        step={current}
        steps={steps}
      />
    </Dialog.Content>
  )
})

export interface WelcomeDialogComponent {
  (props: WelcomeDialogProps): ReactElement
  /** Opens the dialog again, as `Dialog.Trigger`. */
  Trigger: typeof Dialog.Trigger
  /** The window, with its progress and its buttons. */
  Content: typeof Content
  /** One screen of the welcome. */
  Step: typeof Step
}

/**
 * Welcomes people to an application in a few steps, once, and can hand over to a `Tour`. Compose
 * `WelcomeDialog.Content` and its `WelcomeDialog.Step`s inside the root.
 */
export const WelcomeDialog: WelcomeDialogComponent = Object.assign(Root, {
  Trigger: Dialog.Trigger,
  Content,
  Step,
})
