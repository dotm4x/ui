import { Children, Fragment, isValidElement, type ReactNode } from 'react'

import type { SegmentedControlItemProps, SegmentedControlOption } from '../types.js'

/** An option of the control. The control reads its props and draws it. */
export function SegmentedControlItem<TValue extends string = string>(
  _props: SegmentedControlItemProps<TValue>,
): null {
  return null
}

/** The options that the `Item` children declare, also inside lists and fragments. */
export function readOptions<TValue extends string>(
  children: ReactNode,
): SegmentedControlOption<TValue>[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<SegmentedControlItemProps<TValue> & { children?: ReactNode }>(child)) {
      return []
    }

    if (child.type === Fragment) {
      return readOptions<TValue>(child.props.children)
    }

    if (child.type !== SegmentedControlItem) {
      return []
    }

    const { children: label, ...option } = child.props

    return [{ ...option, label }]
  })
}
