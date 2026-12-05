import type { ReactElement } from 'react'

import { ColorPanelArea } from './parts/area.js'
import { ColorPanelEyeDropper } from './parts/eye-dropper.js'
import { ColorPanelInput } from './parts/input.js'
import { ColorPanelPreview } from './parts/preview.js'
import { ColorPanelRoot } from './parts/root.js'
import { ColorPanelSlider } from './parts/slider.js'
import { ColorPanelSwatches } from './parts/swatches.js'
import { ColorPanelWheel } from './parts/wheel.js'
import type { ColorPanelRootProps } from './types.js'

import './color-panel.css'

export type {
  ColorAreaProps,
  ColorChannel,
  ColorDetails,
  ColorEyeDropperProps,
  ColorFormat,
  ColorHsba,
  ColorInputProps,
  ColorPanelPreviewProps,
  ColorPanelRootProps,
  ColorSliderProps,
  ColorSwatchesProps,
  ColorValueProps,
  ColorWheelProps,
} from './types.js'

export interface ColorPanelComponent {
  (props: ColorPanelRootProps): ReactElement
  /** A square where people pick how vivid and how bright the color is. */
  Area: typeof ColorPanelArea
  /** A slider for one channel of the color, such as the hue or the alpha. */
  Slider: typeof ColorPanelSlider
  /** A ring where people pick the hue. */
  Wheel: typeof ColorPanelWheel
  /** A field with the color as text, or with one channel as a number. */
  Input: typeof ColorPanelInput
  /** A group of ready-made colors to choose from. */
  Swatches: typeof ColorPanelSwatches
  /** A button that picks a color from anywhere on the screen. It hides where that is not possible. */
  EyeDropper: typeof ColorPanelEyeDropper
  /** Shows the current color. */
  Preview: typeof ColorPanelPreview
}

/**
 * Lets people pick a color. Compose it with `ColorPanel` and the parts you need:
 * `Area`, `Slider`, `Wheel`, `Input`, `Swatches`, `EyeDropper`, and `Preview`. Every part also works
 * on its own, with its own `value` and `onValueChange`. Colors are read and written with culori.
 */
export const ColorPanel: ColorPanelComponent = Object.assign(ColorPanelRoot, {
  Area: ColorPanelArea,
  Slider: ColorPanelSlider,
  Wheel: ColorPanelWheel,
  Input: ColorPanelInput,
  Swatches: ColorPanelSwatches,
  EyeDropper: ColorPanelEyeDropper,
  Preview: ColorPanelPreview,
})
