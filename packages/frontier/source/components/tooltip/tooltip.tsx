import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import { cloneElement, type ReactElement, useId } from 'react'

import { usePortalContainer } from '../../internal/helpers/portal-container.js'

import './tooltip.css'

/** Preferred side of the trigger where the tooltip is displayed. */
export type TTooltipSide = 'top' | 'right' | 'bottom' | 'left'

/** Props for {@link Tooltip}. */
export interface TTooltipProps {
  /** Single trigger element. Receives the tooltip's `aria-describedby` automatically. */
  children: ReactElement<{ 'aria-describedby'?: string }>
  /** Text displayed in the tooltip. */
  content: string
  /** Additional CSS class for the trigger wrapper. */
  className?: string | undefined
  /**
   * Delay before showing the tooltip, in milliseconds. Defaults to `350`.
   * @default `350`
   */
  openDelay?: number | undefined
  /**
   * Prevents the tooltip from being shown. Defaults to `false`.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Preferred position; Base UI flips and shifts it to fit within the viewport.
   * @default `'top'`
   */
  side?: TTooltipSide | undefined
}

/**
 * Adds a tooltip that appears on hover or focus. The popup is rendered in a
 * portal and associated with the trigger through `aria-describedby`.
 */
export function Tooltip({
  children,
  className,
  content,
  openDelay = 350,
  disabled = false,
  side = 'top',
}: TTooltipProps): ReactElement {
  const tooltipId = useId()
  const portal = usePortalContainer()
  const existingDescribedBy = children.props['aria-describedby']
  const describedBy = disabled
    ? existingDescribedBy
    : [existingDescribedBy, tooltipId].filter(Boolean).join(' ') || undefined
  const wrapperClassName = ['frontier-tooltip', className].filter(Boolean).join(' ')

  return (
    <BaseTooltip.Root disabled={disabled}>
      <span className={wrapperClassName}>
        <BaseTooltip.Trigger
          delay={openDelay}
          render={cloneElement(children, describedBy ? { 'aria-describedby': describedBy } : {})}
        />
      </span>
      {!disabled && (
        <BaseTooltip.Portal keepMounted {...portal}>
          <BaseTooltip.Positioner
            className="frontier-tooltip__positioner"
            side={side}
            sideOffset={6}
          >
            <BaseTooltip.Popup id={tooltipId} role="tooltip" className="frontier-tooltip__content">
              {content}
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      )}
    </BaseTooltip.Root>
  )
}
