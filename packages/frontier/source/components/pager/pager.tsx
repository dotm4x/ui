import { forwardRef } from 'react'

import { ChevronLeft, ChevronRight } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Card } from '../card/card.js'

import { messages } from './messages.js'
import type { PagerItem, PagerProps } from './types.js'

import './pager.css'

function PagerLink({
  direction,
  directionLabel,
  item,
}: {
  direction: 'previous' | 'next'
  directionLabel: string
  item: PagerItem
}) {
  const nextState = direction === 'next'

  return (
    <a className="frontier-pager__link" data-direction={direction} href={item.href}>
      <Card className="frontier-pager__card">
        <Card.Header>
          <span className="frontier-pager__direction">
            {nextState ? null : <ChevronLeft className="frontier-mirrored" aria-hidden="true" />}
            {directionLabel}
            {nextState ? <ChevronRight className="frontier-mirrored" aria-hidden="true" /> : null}
          </span>
          <Card.Title as="p" className="frontier-pager__title">
            {item.label}
          </Card.Title>
        </Card.Header>
      </Card>
    </a>
  )
}

/**
 * Links to the previous and next destinations. It is designed for sequential
 * navigation such as documentation, not for numeric pagination.
 */
export const Pager = forwardRef<HTMLElement, PagerProps>(function Pager(
  {
    previous,
    next,
    previousLabel: previousLabelProp,
    nextLabel: nextLabelProp,
    label: labelProp,
    className,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const previousLabel = previousLabelProp ?? text.previous
  const nextLabel = nextLabelProp ?? text.next
  const label = labelProp ?? text.pagination

  if (!previous && !next) {
    return null
  }

  return (
    <nav
      ref={ref}
      aria-label={label}
      className={classNames('frontier-pager', className)}
      {...props}
    >
      {previous ? (
        <PagerLink direction="previous" directionLabel={previousLabel} item={previous} />
      ) : null}
      {next ? <PagerLink direction="next" directionLabel={nextLabel} item={next} /> : null}
    </nav>
  )
})

export type { PagerItem, PagerProps } from './types.js'

import '../../internal/styles/mirrored.css'
