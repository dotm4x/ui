import type { ComponentType, ReactElement, ReactNode } from 'react'

import { classNames } from '../../helpers/class-names.js'
import { omitUndefined } from '../../helpers/omit-undefined.js'
import { usePortalContainer } from '../../helpers/portal-container.js'

import '../../styles/floating-surface.css'

export type FloatingSide = 'top' | 'right' | 'bottom' | 'left'

export type FloatingAlign = 'start' | 'center' | 'end'

/** Where a floating popup sits relative to its trigger. */
export interface FloatingPlacement {
  /**
   * Side of the trigger the popup prefers. It flips when there is no room.
   * @default `'bottom'`
   */
  side?: FloatingSide | undefined
  /**
   * Alignment along the chosen side.
   * @default `'start'`
   */
  align?: FloatingAlign | undefined
  /**
   * Distance from the trigger, in pixels.
   * @default `4`
   */
  sideOffset?: number | undefined
  /**
   * Shift along the alignment axis, in pixels.
   * @default `0`
   */
  alignOffset?: number | undefined
}

interface PositionerBaseProps {
  side?: FloatingSide
  align?: FloatingAlign
  sideOffset?: number
  alignOffset?: number
  className?: string
  children?: ReactNode
}

interface FloatingPopupProps<TPopupProps extends object, TPositionerProps extends object> {
  Portal: ComponentType<{ children?: ReactNode; container?: HTMLElement; keepMounted?: boolean }>
  Positioner: ComponentType<PositionerBaseProps & TPositionerProps>
  Popup: ComponentType<TPopupProps>
  /** Placement with defaults already applied. */
  placement: FloatingPlacement
  popupProps: TPopupProps
  positionerClassName?: string | undefined
  positionerProps?: TPositionerProps | undefined
  /** Keeps the popup mounted while it is closed, for one that animates in and out. */
  keepMounted?: boolean | undefined
}

/** Renders a Base UI popup in a portal, positioned beside its trigger. */
export function FloatingPopup<TPopupProps extends object, TPositionerProps extends object = object>(
  props: FloatingPopupProps<TPopupProps, TPositionerProps>,
): ReactElement {
  const {
    Portal,
    Popup,
    Positioner,
    placement,
    popupProps,
    positionerClassName,
    positionerProps,
    keepMounted,
  } = props
  const portal = usePortalContainer()

  const positioner: PositionerBaseProps & TPositionerProps = Object.assign(
    {},
    positionerProps,
    omitUndefined(placement),
    { className: classNames('m4x-floating-positioner', positionerClassName) },
  )

  return (
    <Portal {...portal} {...omitUndefined({ keepMounted })}>
      <Positioner {...positioner}>
        <Popup {...popupProps} />
      </Positioner>
    </Portal>
  )
}
