import { type ElementType, forwardRef } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { Paragraph } from '../../../text/paragraph/index.js'
import type {
  TimelineContentProps,
  TimelineDescriptionProps,
  TimelineIndicatorProps,
  TimelineItemProps,
  TimelineProps,
  TimelineTimeProps,
  TimelineTitleProps,
} from '../types.js'

export const TimelineRoot = forwardRef<HTMLOListElement, TimelineProps>(function TimelineRoot(
  { className, orientation = 'vertical', ...props },
  ref,
) {
  return (
    <ol
      {...props}
      ref={ref}
      className={classNames('m4x-timeline', className)}
      data-orientation={orientation}
    />
  )
})

export const TimelineItem = forwardRef<HTMLLIElement, TimelineItemProps>(function TimelineItem(
  { className, variant = 'neutral', ...props },
  ref,
) {
  return (
    <li
      {...props}
      ref={ref}
      className={classNames('m4x-timeline__item', className)}
      data-variant={variant}
    />
  )
})

export const TimelineIndicator = forwardRef<HTMLSpanElement, TimelineIndicatorProps>(
  function TimelineIndicator({ className, ...props }, ref) {
    return (
      <span
        aria-hidden="true"
        {...props}
        ref={ref}
        className={classNames('m4x-timeline__indicator', className)}
      />
    )
  },
)

export const TimelineContent = forwardRef<HTMLDivElement, TimelineContentProps>(
  function TimelineContent({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={classNames('m4x-timeline__content', className)} />
  },
)

export const TimelineTitle = forwardRef<HTMLElement, TimelineTitleProps>(function TimelineTitle(
  { as: Element = 'p', className, ...props },
  ref,
) {
  const Component = Element as ElementType

  return <Component {...props} ref={ref} className={classNames('m4x-timeline__title', className)} />
})

export const TimelineTime = forwardRef<HTMLTimeElement, TimelineTimeProps>(function TimelineTime(
  { className, ...props },
  ref,
) {
  return <time {...props} ref={ref} className={classNames('m4x-timeline__time', className)} />
})

export const TimelineDescription = forwardRef<HTMLParagraphElement, TimelineDescriptionProps>(
  function TimelineDescription({ className, ...props }, ref) {
    return (
      <Paragraph
        {...props}
        ref={ref}
        className={classNames('m4x-timeline__description', className)}
      />
    )
  },
)
