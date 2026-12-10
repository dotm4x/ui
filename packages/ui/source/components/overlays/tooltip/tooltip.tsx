import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import {
  cloneElement,
  createContext,
  type ReactElement,
  type ReactNode,
  useContext,
  useId,
  useRef,
  useState,
} from 'react'

import { atRest } from '../../internal/helpers/at-rest.js'
import { useTravel } from '../../internal/helpers/use-travel.js'
import { FloatingPopup } from '../../internal/primitives/floating-popup/floating-popup.js'

import '../../internal/styles/morph.css'
import './tooltip.css'

/** Preferred side of the trigger where the tooltip is displayed. */
export type TooltipSide = 'top' | 'right' | 'bottom' | 'left'

/** Props for {@link Tooltip}. */
export interface TooltipProps {
  /** Single trigger element. Receives the tooltip's `aria-describedby` automatically. */
  children: ReactElement<{ 'aria-describedby'?: string }>
  /** Text displayed in the tooltip. */
  content: string
  /** Additional CSS class for the trigger wrapper. */
  className?: string | undefined
  /**
   * Prevents the tooltip from being shown. Defaults to `false`.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Preferred position; Base UI flips and shifts it to fit within the viewport.
   * @default `'top'`
   */
  side?: TooltipSide | undefined
}

/** Every tooltip waits the same, so none feels quicker or slower than the rest. */
const showDelay = 350

interface Shown {
  id: string
  element: () => Element | null | undefined
  content: string
  side: TooltipSide
}

const groupContext = createContext<ReturnType<typeof BaseTooltip.createHandle<Shown>> | null>(null)

function SharedTooltip({ shown }: { shown: Shown | undefined }): ReactElement {
  const travel = useTravel(shown?.id)

  // Each trigger carries its own description, so this is only what is seen.
  return (
    <FloatingPopup
      Portal={BaseTooltip.Portal}
      Positioner={BaseTooltip.Positioner}
      Popup={BaseTooltip.Popup}
      placement={{ side: shown?.side ?? 'top', sideOffset: 8 }}
      positionerClassName="m4x-tooltip__positioner m4x-morph-positioner"
      positionerProps={{ anchor: atRest(shown?.element()), 'data-travel': travel }}
      popupProps={{
        'aria-hidden': 'true',
        className: 'm4x-tooltip__content m4x-tooltip__content--shared m4x-morph-popup',
        children: (
          <>
            <BaseTooltip.Arrow className="m4x-tooltip__arrow" />
            <BaseTooltip.Viewport className="m4x-morph-viewport">
              {shown?.content}
            </BaseTooltip.Viewport>
          </>
        ),
      }}
    />
  )
}

/**
 * Lets the tooltips inside share one popup, which travels from one trigger to the next and changes
 * into its content, instead of one closing as another opens. For a row of buttons, such as a toolbar.
 */
export function TooltipGroup({ children }: { children: ReactNode }): ReactElement {
  const [handle] = useState(() => BaseTooltip.createHandle<Shown>())

  return (
    <groupContext.Provider value={handle}>
      <BaseTooltip.Provider>{children}</BaseTooltip.Provider>
      <BaseTooltip.Root handle={handle}>
        {({ payload }) => <SharedTooltip shown={payload} />}
      </BaseTooltip.Root>
    </groupContext.Provider>
  )
}

/**
 * Adds a tooltip that appears on hover or focus. The popup is rendered in a
 * portal and associated with the trigger through `aria-describedby`.
 */
export function Tooltip({
  children,
  className,
  content,
  disabled = false,
  side = 'top',
}: TooltipProps): ReactElement {
  const tooltipId = useId()
  const existingDescribedBy = children.props['aria-describedby']
  const describedBy = disabled
    ? existingDescribedBy
    : [existingDescribedBy, tooltipId].filter(Boolean).join(' ') || undefined
  const wrapperClassName = ['m4x-tooltip', className].filter(Boolean).join(' ')
  const group = useContext(groupContext)
  const wrapper = useRef<HTMLSpanElement>(null)

  if (group) {
    return (
      <span ref={wrapper} className={wrapperClassName}>
        <BaseTooltip.Trigger
          handle={group}
          payload={{
            id: tooltipId,
            element: () => wrapper.current?.firstElementChild,
            content,
            side,
          }}
          delay={showDelay}
          disabled={disabled}
          render={cloneElement(children, describedBy ? { 'aria-describedby': describedBy } : {})}
        />
        {!disabled && (
          <span id={tooltipId} role="tooltip" hidden>
            {content}
          </span>
        )}
      </span>
    )
  }

  return (
    <BaseTooltip.Root disabled={disabled}>
      <span ref={wrapper} className={wrapperClassName}>
        <BaseTooltip.Trigger
          delay={showDelay}
          render={cloneElement(children, describedBy ? { 'aria-describedby': describedBy } : {})}
        />
      </span>
      {!disabled && (
        <FloatingPopup
          keepMounted
          Portal={BaseTooltip.Portal}
          Positioner={BaseTooltip.Positioner}
          Popup={BaseTooltip.Popup}
          placement={{ side, sideOffset: 8 }}
          positionerClassName="m4x-tooltip__positioner"
          positionerProps={{ anchor: () => atRest(wrapper.current?.firstElementChild) }}
          popupProps={{
            id: tooltipId,
            role: 'tooltip',
            className: 'm4x-tooltip__content',
            children: (
              <>
                <BaseTooltip.Arrow className="m4x-tooltip__arrow" />
                {content}
              </>
            ),
          }}
        />
      )}
    </BaseTooltip.Root>
  )
}
