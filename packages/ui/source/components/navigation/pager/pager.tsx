import { forwardRef } from 'react'

import { ChevronLeft, ChevronRight } from '../../../icons/index.js'
import { Card } from '../../content/card/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'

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
    <a className="m4x-pager__link" data-direction={direction} href={item.href}>
      <Card className="m4x-pager__card">
        <Card.Header>
          <span className="m4x-pager__direction">
            {nextState ? null : <ChevronLeft className="m4x-mirrored" aria-hidden="true" />}
            {directionLabel}
            {nextState ? <ChevronRight className="m4x-mirrored" aria-hidden="true" /> : null}
          </span>
          <Card.Title as="p" className="m4x-pager__title">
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
    <nav ref={ref} aria-label={label} className={classNames('m4x-pager', className)} {...props}>
      {previous ? (
        <PagerLink direction="previous" directionLabel={previousLabel} item={previous} />
      ) : null}
      {next ? <PagerLink direction="next" directionLabel={nextLabel} item={next} /> : null}
    </nav>
  )
})

export type { PagerItem, PagerProps } from './types.js'

import '../../internal/styles/mirrored.css'
