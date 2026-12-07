import { forwardRef, type ReactElement } from 'react'

import { ChevronLeft, ChevronRight } from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { Button } from '../../button/button.js'
import { useCarousel } from '../context.js'
import { messages } from '../messages.js'
import type {
  CarouselButtonProps,
  CarouselContentProps,
  CarouselDotsProps,
  CarouselItemProps,
} from '../types.js'

import '../../../internal/styles/mirrored.css'

export const CarouselContent = forwardRef<HTMLDivElement, CarouselContentProps>(
  function CarouselContent({ className, ...props }, ref) {
    const { viewportRef } = useCarousel()

    return (
      <div ref={viewportRef} className="frontier-carousel__viewport">
        <div {...props} ref={ref} className={classNames('frontier-carousel__content', className)} />
      </div>
    )
  },
)

export const CarouselItem = forwardRef<HTMLDivElement, CarouselItemProps>(function CarouselItem(
  { className, ...props },
  ref,
) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      {...props}
      ref={ref}
      className={classNames('frontier-carousel__item', className)}
    />
  )
})

export function CarouselPrevious({
  className,
  disabled = false,
  onClick,
  size = 'icon',
  variant = 'outline',
  ...props
}: CarouselButtonProps): ReactElement {
  const text = useMessages(messages)

  const { previousAvailable, scrollPrev } = useCarousel()

  return (
    <Button
      aria-label={text.previousSlide}
      {...props}
      size={size}
      variant={variant}
      disabled={disabled || !previousAvailable}
      className={classNames(
        'frontier-carousel__button',
        'frontier-carousel__button--previous',
        className,
      )}
      onClick={(event) => {
        onClick?.(event)

        if (!event.defaultPrevented) {
          scrollPrev()
        }
      }}
    >
      <ChevronLeft className="frontier-mirrored" aria-hidden="true" />
    </Button>
  )
}

export function CarouselNext({
  className,
  disabled = false,
  onClick,
  size = 'icon',
  variant = 'outline',
  ...props
}: CarouselButtonProps): ReactElement {
  const text = useMessages(messages)

  const { nextAvailable, scrollNext } = useCarousel()

  return (
    <Button
      aria-label={text.nextSlide}
      {...props}
      size={size}
      variant={variant}
      disabled={disabled || !nextAvailable}
      className={classNames(
        'frontier-carousel__button',
        'frontier-carousel__button--next',
        className,
      )}
      onClick={(event) => {
        onClick?.(event)

        if (!event.defaultPrevented) {
          scrollNext()
        }
      }}
    >
      <ChevronRight className="frontier-mirrored" aria-hidden="true" />
    </Button>
  )
}

export const CarouselDots = forwardRef<HTMLDivElement, CarouselDotsProps>(function CarouselDots(
  { className, getLabel, ...props },
  ref,
) {
  const text = useMessages(messages)

  const { scrollTo, selectedIndex, snapCount } = useCarousel()

  return (
    <div
      role="group"
      aria-label={text.slides}
      {...props}
      ref={ref}
      className={classNames('frontier-carousel__dots', className)}
    >
      {Array.from({ length: snapCount }, (_, index) => (
        <button
          key={index}
          type="button"
          className="frontier-carousel__dot"
          aria-label={getLabel ? getLabel(index, snapCount) : text.goToSlide(index + 1)}
          aria-current={index === selectedIndex ? 'true' : undefined}
          onClick={() => {
            scrollTo(index)
          }}
        />
      ))}
    </div>
  )
})
