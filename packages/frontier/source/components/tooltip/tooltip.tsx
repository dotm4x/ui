import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import {
  cloneElement,
  createContext,
  type ReactElement,
  type ReactNode,
  useContext,
  useId,
  useState,
} from 'react'

import { usePortalContainer } from '../../internal/helpers/portal-container.js'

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
  content: string
  side: TooltipSide
}

const groupContext = createContext<ReturnType<typeof BaseTooltip.createHandle<Shown>> | null>(null)

/**
 * Lets the tooltips inside share one popup, which travels from one trigger to the next and changes
 * into its content, instead of one closing as another opens. For a row of buttons, such as a toolbar.
 */
export function TooltipGroup({ children }: { children: ReactNode }): ReactElement {
  const [handle] = useState(() => BaseTooltip.createHandle<Shown>())
  const portal = usePortalContainer()

  return (
    <groupContext.Provider value={handle}>
      <BaseTooltip.Provider>{children}</BaseTooltip.Provider>
      <BaseTooltip.Root handle={handle}>
        {({ payload }) => (
          <BaseTooltip.Portal {...portal}>
            <BaseTooltip.Positioner
              className="frontier-tooltip__positioner frontier-morph-positioner"
              side={payload?.side ?? 'top'}
              sideOffset={8}
            >
              {/* Each trigger carries its own description, so this is only what is seen. */}
              <BaseTooltip.Popup
                aria-hidden="true"
                className="frontier-tooltip__content frontier-tooltip__content--shared frontier-morph-popup"
              >
                <BaseTooltip.Arrow className="frontier-tooltip__arrow" />
                <BaseTooltip.Viewport className="frontier-morph-viewport">
                  {payload?.content}
                </BaseTooltip.Viewport>
              </BaseTooltip.Popup>
            </BaseTooltip.Positioner>
          </BaseTooltip.Portal>
        )}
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
  const portal = usePortalContainer()
  const existingDescribedBy = children.props['aria-describedby']
  const describedBy = disabled
    ? existingDescribedBy
    : [existingDescribedBy, tooltipId].filter(Boolean).join(' ') || undefined
  const wrapperClassName = ['frontier-tooltip', className].filter(Boolean).join(' ')
  const group = useContext(groupContext)

  if (group) {
    return (
      <span className={wrapperClassName}>
        <BaseTooltip.Trigger
          handle={group}
          payload={{ content, side }}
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
      <span className={wrapperClassName}>
        <BaseTooltip.Trigger
          delay={showDelay}
          render={cloneElement(children, describedBy ? { 'aria-describedby': describedBy } : {})}
        />
      </span>
      {!disabled && (
        <BaseTooltip.Portal keepMounted {...portal}>
          <BaseTooltip.Positioner
            className="frontier-tooltip__positioner"
            side={side}
            sideOffset={8}
          >
            <BaseTooltip.Popup id={tooltipId} role="tooltip" className="frontier-tooltip__content">
              <BaseTooltip.Arrow className="frontier-tooltip__arrow" />
              {content}
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      )}
    </BaseTooltip.Root>
  )
}
