import type { HTMLAttributes, ReactNode } from 'react'

export interface TModelViewerLabels {
  ar: string
  collapse: string
  error: string
  expand: string
  loading: string
  reset: string
  variants: string
  zoomIn: string
  zoomOut: string
}

export type TModelViewerProps = Omit<HTMLAttributes<HTMLDivElement>, 'onError' | 'onLoad'> & {
  /** Address of a `.glb` or `.gltf` model. */
  src: string
  /** Describes the model to people who cannot see it. */
  alt: string
  /** Image shown while the model loads. */
  poster?: string | undefined
  /**
   * Turns the model on its own until people move it.
   * @default `false`
   */
  autoRotate?: boolean | undefined
  /**
   * Stops the wheel and pinching from zooming. A plain viewer allows it only in full view.
   * @default `false`
   */
  disableZoom?: boolean | undefined
  /**
   * Offers to place the model in the room with the camera, where the device can.
   * @default `false`
   */
  ar?: boolean | undefined
  /** A `.usdz` model for AR on iOS. One is made from the model without it. */
  iosSrc?: string | undefined
  /**
   * Starting view: angle around, angle from above, and distance.
   * @default `'0deg 75deg 105%'`
   */
  cameraOrbit?: string | undefined
  /**
   * Brightness. Defaults to `1`.
   * @default `1`
   */
  exposure?: number | undefined
  /**
   * Strength of the shadow under the model, from `0` to `1`. Defaults to `1`.
   * @default `1`
   */
  shadowIntensity?: number | undefined
  /** Selected material variant, in controlled mode. */
  materialVariant?: string | undefined
  /** Material variant selected at the start, in uncontrolled mode. */
  defaultMaterialVariant?: string | undefined
  /** Called when people pick a material variant of the model. */
  onMaterialVariantChange?: ((materialVariant: string) => void) | undefined
  /**
   * `surface` frames the model with its buttons. `plain` shows only the model: no
   * box or buttons, no zooming in the page, and a click opens the full view.
   * Defaults to `surface`.
   * @default `'surface'`
   */
  appearance?: 'surface' | 'plain' | undefined
  /**
   * Whether the buttons and variants show in the page. Defaults to `true` on a surface.
   * @default `true` on a surface
   */
  controls?: boolean | undefined
  /**
   * Whether a click on the model opens the full view. Defaults to `true` when plain.
   * @default `true` when plain
   */
  expandOnClick?: boolean | undefined
  /** Called once the model shows. */
  onLoad?: (() => void) | undefined
  /** Called when the model cannot be shown. */
  onError?: (() => void) | undefined
  /** Translations of the names and messages. */
  labels?: Partial<TModelViewerLabels> | undefined
  /** `ModelViewer.Hotspot` elements. */
  children?: ReactNode | undefined
}

export interface TModelViewerHotspotProps {
  /** Name of the point. It titles what opens. */
  label: string
  /** Point on the model, in meters, such as `0 1.2 0.3`. */
  position: string
  /** Direction the point faces; the hotspot hides when it faces away. */
  normal?: string | undefined
  /** More about the point. */
  children?: ReactNode | undefined
}
