import { motion } from 'motion/react'
import {
  type ForwardedRef,
  forwardRef,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
  useState,
} from 'react'

import { selectEdgeRadioOnKeyDown } from '../../internal/helpers/radio-edge-keys.js'
import { springSelector } from '../../styles/motion.js'

function resolveIndicatorTransition(still: boolean, dragging: boolean) {
  if (still) {
    return { duration: 0 }
  }

  // Position and size follow the drag together: a size that lags would stick out at an end.
  if (dragging) {
    return { duration: 0 }
  }

  return springSelector
}

import { useSegmentedControl } from './hooks/use-segmented-control.js'
import { SegmentedControlOptionItem } from './parts/option.js'
import type { TSegmentedControlProps } from './types.js'

import './segmented-control.css'

export type {
  TSegmentedControlOption,
  TSegmentedControlProps,
  TSegmentedControlSize,
} from './types.js'

type TSegmentedControlComponent = <TValue extends string = string>(
  props: TSegmentedControlProps<TValue> & { ref?: Ref<HTMLDivElement> },
) => ReactNode

/**
 * Renders a single-selection radio group with controlled and uncontrolled modes.
 * Supports dragging the selection indicator with a mouse or touch input.
 */
export const SegmentedControl: TSegmentedControlComponent = forwardRef(function SegmentedControl<
  TValue extends string = string,
>(
  {
    'aria-describedby': ariaDescribedBy,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    className,
    defaultValue,
    disabled = false,
    id,
    label,
    name,
    onChange,
    onKeyDown,
    options,
    size = 'medium',
    value,
    ...props
  }: TSegmentedControlProps<TValue>,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    controlId,
    groupName,
    setContainerRef,
    selectedValue,
    selectedOption,
    indicatorBounds,
    drag,
    reduceMotion,
    registerItem,
    handleSelect,
  } = useSegmentedControl({
    options,
    value,
    defaultValue,
    disabled,
    id,
    name,
    onChange,
    forwardedRef: ref,
  })

  // The indicator travels only for the person. What moves it before they touch the control, such
  // as styles or fonts arriving late, or a stored value read after loading, places it at once.
  const [engaged, setEngaged] = useState(false)

  const labelId = label ? `${controlId}-label` : undefined
  const resolvedAriaLabelledBy = ariaLabelledBy ?? labelId
  const classes = ['frontier-segmented-control', `frontier-segmented-control--${size}`, className]
    .filter(Boolean)
    .join(' ')

  const controlContent = (
    <div
      {...props}
      ref={setContainerRef}
      id={controlId}
      role="radiogroup"
      className={classes}
      aria-label={ariaLabel}
      aria-labelledby={resolvedAriaLabelledBy}
      aria-describedby={ariaDescribedBy}
      aria-disabled={disabled || undefined}
      data-disabled={disabled || undefined}
      data-dragging={drag.dragging || undefined}
      onPointerDownCapture={() => {
        setEngaged(true)
      }}
      onKeyDownCapture={() => {
        setEngaged(true)
      }}
      onPointerDown={drag.onPointerDown}
      onPointerMove={drag.onPointerMove}
      onPointerUp={drag.onPointerUp}
      onPointerCancel={drag.onPointerCancel}
      onClickCapture={drag.onClickCapture}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event)
        if (!event.defaultPrevented) {
          selectEdgeRadioOnKeyDown(event)
        }
      }}
    >
      {selectedOption && indicatorBounds && (
        <motion.span
          // A hidden one measures nothing. A new element once shown appears in place, instead of
          // travelling there from the start.
          key={indicatorBounds.width > 0 ? 'placed' : 'unplaced'}
          className="frontier-segmented-control__indicator"
          data-disabled={disabled || (selectedOption.disabled ?? false) || undefined}
          aria-hidden="true"
          initial={false}
          animate={{
            left: indicatorBounds.left,
            width: indicatorBounds.width,
          }}
          transition={resolveIndicatorTransition(!engaged || Boolean(reduceMotion), drag.dragging)}
        />
      )}

      {options.map((option, index) => (
        <SegmentedControlOptionItem
          key={`${option.value}-${String(index)}`}
          option={option}
          index={index}
          controlId={controlId}
          groupName={groupName}
          selectedValue={selectedValue}
          disabled={disabled}
          onSelect={handleSelect}
          registerItem={registerItem}
        />
      ))}
    </div>
  )

  if (label) {
    return (
      <div className="frontier-segmented-control-field" data-disabled={disabled || undefined}>
        <span id={labelId} className="frontier-segmented-control__group-label">
          {label}
        </span>
        {controlContent}
      </div>
    )
  }

  return controlContent
}) as unknown as TSegmentedControlComponent
