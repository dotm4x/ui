import { motion } from 'motion/react'
import {
  type ForwardedRef,
  forwardRef,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
  useMemo,
  useState,
} from 'react'

import { holdInside } from '../../internal/helpers/hold-inside.js'
import { selectEdgeRadioOnKeyDown } from '../../internal/helpers/radio-edge-keys.js'
import { springSelector } from '../../styles/motion.js'

function resolveIndicatorTransition(still: boolean, dragging: boolean) {
  if (still) {
    return { duration: 0 }
  }

  if (dragging) {
    return { left: { duration: 0 }, width: springSelector }
  }

  return springSelector
}

import { useSegmentedControl } from './hooks/use-segmented-control.js'
import { readOptions, SegmentedControlItem } from './parts/item.js'
import { SegmentedControlOptionItem } from './parts/option.js'
import type { SegmentedControlProps } from './types.js'

import './segmented-control.css'

export type {
  SegmentedControlItemProps,
  SegmentedControlProps,
  SegmentedControlSize,
} from './types.js'

type SegmentedControlComponent = (<TValue extends string = string>(
  props: SegmentedControlProps<TValue> & {
    /**
     * The element, once it is on the page.
     */
    ref?: Ref<HTMLDivElement>
  },
) => ReactNode) & {
  /** One option of the control. */
  Item: typeof SegmentedControlItem
}

/**
 * Renders a single-selection radio group with controlled and uncontrolled modes.
 * Supports dragging the selection indicator with a mouse or touch input.
 */
const SegmentedControlRoot = forwardRef(function SegmentedControl<TValue extends string = string>(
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
    onValueChange,
    onKeyDown,
    children,
    size = 'medium',
    value,
    ...props
  }: SegmentedControlProps<TValue>,
  ref: ForwardedRef<HTMLDivElement>,
) {
  // Stable while the children are: the indicator measures again whenever the options change.
  const options = useMemo(() => readOptions<TValue>(children), [children])
  const {
    controlId,
    groupName,
    containerRef,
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
    onValueChange,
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
          // Only a drag moves it at once. While it springs, the cap would pull it back from here.
          style={holdInside(
            drag.dragging ? (containerRef.current?.clientWidth ?? 0) : 0,
            indicatorBounds.left,
          )}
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
})

/** A single choice among a few options, shown side by side. */
export const SegmentedControl = Object.assign(SegmentedControlRoot, {
  Item: SegmentedControlItem,
}) as unknown as SegmentedControlComponent
