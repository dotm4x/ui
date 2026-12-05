import type { HTMLAttributes, ReactElement, ReactNode } from 'react'

import type {
  ImageZoomButtonProps,
  ImageZoomContentProps,
  ImageZoomToolbarProps,
} from '../image-zoom/image-zoom.js'

/** One picture of the gallery, as its trigger declares it. */
export interface LightboxItem {
  /** Tells the picture apart from the others. It is the `value` of the trigger that opens it. */
  id: string
  /** Source of the picture when it is enlarged. */
  src: string
  /** Text that describes the picture. */
  alt: string
  /** Text shown with the picture when it is enlarged. */
  caption?: ReactNode | undefined
  /** Source of the small picture in the strip under the enlarged one. Defaults to `src`. */
  thumbnail?: string | undefined
}

/** Props for the {@link Lightbox} root component. */
export interface LightboxProps {
  /** Controlled open state. Omit to let the lightbox manage its own state. */
  open?: boolean | undefined
  /**
   * Initial open state when uncontrolled. Defaults to `false`.
   * @default `false`
   */
  defaultOpen?: boolean | undefined
  /** Called with the requested open state when the lightbox opens or closes. */
  onOpenChange?: ((open: boolean) => void) | undefined
  /** The `id` of the picture that is shown, in controlled mode. */
  value?: string | undefined
  /**
   * The `id` of the picture that is shown at the start. Defaults to the first one.
   * @default The first one
   */
  defaultValue?: string | undefined
  /** Called with the `id` of the picture that becomes the shown one. */
  onValueChange?: ((value: string) => void) | undefined
  /**
   * Goes from the last picture to the first, and from the first to the last. Defaults to `false`.
   * @default `false`
   */
  loop?: boolean | undefined
  /**
   * The highest zoom, as a multiple of the size a picture has when it opens. Defaults to `4`.
   * @default `4`
   */
  maxZoom?: number | undefined
  /** Parts, such as `Lightbox.Trigger` and `Lightbox.Content`. */
  children?: ReactNode | undefined
}

/** Props for `Lightbox.Trigger`. */
export interface LightboxTriggerProps {
  /** Tells the picture apart from the others. */
  value: string
  /** The small image that people press, as one `img` element. */
  children: ReactElement
  /** Source of the picture when it is enlarged. Defaults to the one of the small image. */
  src?: string | undefined
  /** Text that describes the picture. Defaults to the one of the small image. */
  alt?: string | undefined
  /** Text shown with the picture when it is enlarged. */
  caption?: ReactNode | undefined
  /** Source of the small picture in the strip under the enlarged one. Defaults to `src`. */
  thumbnail?: string | undefined
  /** Class for the button that wraps the image. */
  className?: string | undefined
}

/** Props for `Lightbox.Content`. */
export type LightboxContentProps = Omit<
  ImageZoomContentProps,
  'alt' | 'bottomSpace' | 'direction' | 'src' | 'srcSet'
> & {
  /**
   * Shows the strip of small pictures under the enlarged one, when the default controls are used.
   * Defaults to `true`.
   * @default `true`
   */
  thumbnails?: boolean | undefined
}

/** Props for `Lightbox.Toolbar`, the bar of actions. */
export type LightboxToolbarProps = ImageZoomToolbarProps

/** Props for `Lightbox.ZoomIn`, `Lightbox.ZoomOut`, `Lightbox.Close`, `Lightbox.Previous`, and `Lightbox.Next`. */
export type LightboxButtonProps = ImageZoomButtonProps

/** Props for `Lightbox.Counter`, which says which picture is shown. */
export type LightboxCounterProps = HTMLAttributes<HTMLSpanElement>

/** Props for `Lightbox.Footer`, the area under the picture that holds the caption and the strip. */
export type LightboxFooterProps = HTMLAttributes<HTMLDivElement>

/** Props for `Lightbox.Caption`, which shows the caption of the picture. It shows nothing without one. */
export type LightboxCaptionProps = Omit<HTMLAttributes<HTMLParagraphElement>, 'children'>

/** Props for `Lightbox.Thumbnails`, the strip of small pictures. */
export type LightboxThumbnailsProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'>
