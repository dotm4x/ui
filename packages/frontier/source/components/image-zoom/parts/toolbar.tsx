import { forwardRef, type ReactElement } from 'react'

import { Minus, Plus, X } from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { Button } from '../../button/button.js'
import { useImageZoomContext } from '../context.js'
import { messages } from '../messages.js'
import type {
  ImageZoomButtonProps,
  ImageZoomCaptionProps,
  ImageZoomToolbarProps,
} from '../types.js'

const zoomStep = 1.5

export const ImageZoomToolbar = forwardRef<HTMLDivElement, ImageZoomToolbarProps>(
  function ImageZoomToolbar({ className, placement = 'top', ...props }, ref) {
    const text = useMessages(messages)

    return (
      <div
        aria-label={text.controls}
        role="group"
        {...props}
        ref={ref}
        className={classNames(
          'frontier-image-zoom__toolbar',
          'frontier-floating-surface',
          className,
        )}
        data-placement={placement}
      />
    )
  },
)

export function ImageZoomZoomIn({
  disabled = false,
  onClick,
  ...props
}: ImageZoomButtonProps): ReactElement {
  const text = useMessages(messages)

  const { imageRef, maxZoom, zoom, zoomBy } = useImageZoomContext('ImageZoom.ZoomIn')

  return (
    <Button
      aria-label={text.zoomIn}
      size="icon"
      variant="ghost"
      {...props}
      disabled={disabled || zoom.scale >= maxZoom}
      type="button"
      onClick={(event) => {
        onClick?.(event)

        if (!event.defaultPrevented) {
          zoomBy(zoomStep, {
            height: imageRef.current?.offsetHeight ?? 0,
            width: imageRef.current?.offsetWidth ?? 0,
          })
        }
      }}
    >
      <Plus aria-hidden="true" />
    </Button>
  )
}

export function ImageZoomZoomOut({
  disabled = false,
  onClick,
  ...props
}: ImageZoomButtonProps): ReactElement {
  const text = useMessages(messages)

  const { imageRef, zoom, zoomBy } = useImageZoomContext('ImageZoom.ZoomOut')

  return (
    <Button
      aria-label={text.zoomOut}
      size="icon"
      variant="ghost"
      {...props}
      disabled={disabled || zoom.scale <= 1}
      type="button"
      onClick={(event) => {
        onClick?.(event)

        if (!event.defaultPrevented) {
          zoomBy(1 / zoomStep, {
            height: imageRef.current?.offsetHeight ?? 0,
            width: imageRef.current?.offsetWidth ?? 0,
          })
        }
      }}
    >
      <Minus aria-hidden="true" />
    </Button>
  )
}

export function ImageZoomClose({ onClick, ...props }: ImageZoomButtonProps): ReactElement {
  const text = useMessages(messages)

  const { requestOpenChange } = useImageZoomContext('ImageZoom.Close')

  return (
    <Button
      data-icon-press={undefined}
      aria-label={text.close}
      size="icon"
      variant="ghost"
      {...props}
      type="button"
      onClick={(event) => {
        onClick?.(event)

        if (!event.defaultPrevented) {
          requestOpenChange(false)
        }
      }}
    >
      <X aria-hidden="true" />
    </Button>
  )
}

export const ImageZoomCaption = forwardRef<HTMLParagraphElement, ImageZoomCaptionProps>(
  function ImageZoomCaption({ className, ...props }, ref) {
    return (
      <p
        {...props}
        ref={ref}
        className={classNames(
          'frontier-image-zoom__caption',
          'frontier-floating-surface',
          className,
        )}
      />
    )
  },
)
