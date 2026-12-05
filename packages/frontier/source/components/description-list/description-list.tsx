import { forwardRef, type HTMLAttributes } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import './description-list.css'

export type TDescriptionListRootProps = HTMLAttributes<HTMLDListElement> & {
  /**
   * `horizontal` puts each detail beside its term, and under it when there is
   * little room. `vertical` always puts it under. Defaults to `horizontal`.
   * @default `'horizontal'`
   */
  orientation?: 'horizontal' | 'vertical' | undefined
  /**
   * Columns of a vertical list with room for them. Defaults to `1`.
   * @default `1`
   */
  columns?: 1 | 2 | 3 | undefined
  /**
   * Draws a line between items.
   * @default `false`
   */
  divided?: boolean | undefined
}

export type TDescriptionListItemProps = HTMLAttributes<HTMLDivElement>

export type TDescriptionListPartProps = HTMLAttributes<HTMLElement>

const Root = forwardRef<HTMLDListElement, TDescriptionListRootProps>(function DescriptionListRoot(
  { className, columns = 1, divided = false, orientation = 'horizontal', ...props },
  ref,
) {
  return (
    <dl
      {...props}
      ref={ref}
      className={classNames(
        'frontier-description-list',
        `frontier-description-list--${orientation}`,
        className,
      )}
      data-columns={orientation === 'vertical' ? columns : undefined}
      data-divided={divided || undefined}
    />
  )
})

const Item = forwardRef<HTMLDivElement, TDescriptionListItemProps>(function DescriptionListItem(
  { className, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={classNames('frontier-description-list__item', className)}
    />
  )
})

const Term = forwardRef<HTMLElement, TDescriptionListPartProps>(function DescriptionListTerm(
  { className, ...props },
  ref,
) {
  return (
    <dt {...props} ref={ref} className={classNames('frontier-description-list__term', className)} />
  )
})

const Details = forwardRef<HTMLElement, TDescriptionListPartProps>(function DescriptionListDetails(
  { className, ...props },
  ref,
) {
  return (
    <dd
      {...props}
      ref={ref}
      className={classNames('frontier-description-list__details', className)}
    />
  )
})

type TDescriptionListRootComponent = typeof Root

export interface TDescriptionListComponent extends TDescriptionListRootComponent {
  /** Groups a term with its details. */
  Item: typeof Item
  /** The name of a piece of data. */
  Term: typeof Term
  /** Its value. */
  Details: typeof Details
}

/** Names and values of one thing, such as an order, a profile, or an invoice. */
export const DescriptionList: TDescriptionListComponent = Object.assign(Root, {
  Item,
  Term,
  Details,
})
