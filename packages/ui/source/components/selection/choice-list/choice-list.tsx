'use client'

import {
  forwardRef,
  type ForwardRefExoticComponent,
  type ReactNode,
  type RefAttributes,
} from 'react'

import { Check } from '../../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import {
  ChoiceGrid,
  type ChoiceGridItemProps,
  type ChoiceGridPartProps,
  type ChoiceGridProps,
} from '../choice-grid/index.js'

import './choice-list.css'

/** Props of `ChoiceList`. Give it a name with `aria-label` or `aria-labelledby`. */
export type ChoiceListProps = Omit<ChoiceGridProps, 'minItemWidth'>

/** Props of `ChoiceList.Item`. */
export type ChoiceListItemProps = ChoiceGridItemProps & {
  /** What marks the chosen row, in place of the check. `null` shows nothing. */
  indicator?: ReactNode
}

/** Props of the parts inside an item. */
export type ChoiceListPartProps = ChoiceGridPartProps

// One column of a choice grid: the choosing, the keys, and the highlight are the same.
const Root = forwardRef<HTMLDivElement, ChoiceListProps>(function ChoiceList(
  { className, ...props },
  ref,
) {
  return (
    <ChoiceGrid
      {...props}
      ref={ref}
      minItemWidth="100%"
      className={classNames('m4x-choice-list', className)}
    />
  )
})

const Item = forwardRef<HTMLButtonElement, ChoiceListItemProps>(function ChoiceListItem(
  { render, children, className, href, indicator, ...props },
  ref,
) {
  return (
    <ChoiceGrid.Item
      {...props}
      ref={ref}
      render={render}
      href={href}
      className={classNames('m4x-choice-list__item', className)}
    >
      {render ? (
        children
      ) : (
        <>
          {children}
          {href === undefined && indicator === undefined && (
            <Check aria-hidden="true" className="m4x-choice-list__check" data-icon-still="" />
          )}
          {href === undefined && indicator !== undefined && indicator !== null && (
            <span aria-hidden="true" className="m4x-choice-list__indicator">
              {indicator}
            </span>
          )}
        </>
      )}
    </ChoiceGrid.Item>
  )
})

const part = (name: string, displayName: string) => {
  const Part = forwardRef<HTMLSpanElement, ChoiceListPartProps>(function Part(
    { className, ...props },
    ref,
  ) {
    return (
      <span {...props} ref={ref} className={classNames(`m4x-choice-list__${name}`, className)} />
    )
  })
  Part.displayName = displayName

  return Part
}

export interface ChoiceListComponent extends ForwardRefExoticComponent<
  ChoiceListProps & RefAttributes<HTMLDivElement>
> {
  /** One row: a button, or a link when it has `href`. */
  Item: typeof Item
  /** An icon or a picture at the start of the row. */
  Media: ReturnType<typeof part>
  /** The name of an option. */
  Title: ReturnType<typeof part>
  /** A line under the name. */
  Description: ReturnType<typeof part>
}

/** Rows to choose one of: a highlight glides to the one under the pointer or focus. */
export const ChoiceList: ChoiceListComponent = Object.assign(Root, {
  Item,
  Media: part('media', 'ChoiceList.Media'),
  Title: part('title', 'ChoiceList.Title'),
  Description: part('description', 'ChoiceList.Description'),
})
