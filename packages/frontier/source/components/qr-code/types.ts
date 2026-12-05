import type { SVGAttributes } from 'react'

/** Shape of the modules: joined with round corners, separate soft tiles, or plain squares. */
export type TQRCodeVariant = 'rounded' | 'tiles' | 'square'

/** Shape of the three corner markers. */
export type TQRCodeEyeVariant = 'rounded' | 'circle' | 'square'

/** How much of a damaged or covered code can still be read, from 7% to 30%. */
export type TQRCodeErrorCorrection = 'L' | 'M' | 'Q' | 'H'

export interface TQRCodeOptions {
  /**
   * Defaults to `rounded`.
   * @default `'rounded'`
   */
  variant?: TQRCodeVariant | undefined
  /**
   * Defaults to the shape that goes with the variant.
   * @default follows `variant`
   */
  eyeVariant?: TQRCodeEyeVariant | undefined
  /**
   * Color of the modules. Keep it much darker than the background.
   * @default near black
   */
  color?: string | undefined
  /**
   * Color of the corner markers. Defaults to `color`.
   * @default `color`
   */
  eyeColor?: string | undefined
  /**
   * Color behind the code, or `transparent` over a light surface.
   * @default white
   */
  background?: string | undefined
  /**
   * Defaults to `M`, or `H` with a logo, which covers part of the code.
   * @default `'M'`, `'H'` with a logo
   */
  errorCorrection?: TQRCodeErrorCorrection | undefined
  /**
   * Quiet zone around the code, in modules. Scanners expect `4`, the default.
   * @default `4`
   */
  margin?: number | undefined
  /** Address of an image to put in the middle. */
  logo?: string | undefined
  /**
   * Width of the logo as a part of the code, up to `0.3`. Defaults to `0.22`.
   * @default `0.22`
   */
  logoSize?: number | undefined
}

export type TQRCodeProps = Omit<
  SVGAttributes<SVGSVGElement>,
  'children' | 'color' | 'height' | 'width'
> &
  TQRCodeOptions & {
    /** What the code says, such as a link. */
    value: string
    /**
     * Width and height, in pixels or any CSS length. Defaults to `192`.
     * @default `192`
     */
    size?: number | string | undefined
    /**
     * Name for screen readers. Defaults to `QR code` followed by the value.
     * @default `'QR code: …'`
     */
    label?: string | undefined
  }
