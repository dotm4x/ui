import type { HTMLAttributes, ReactNode } from 'react'

import type { ButtonProps } from '../../actions/button/button.js'
import type { ColorSwatchProps } from '../../content/color-swatch/types.js'
import type { InputProps } from '../input/input.js'

/** How a color is written in the value: `#2563eb`, `rgb(...)`, `hsl(...)`, or `oklch(...)`. */
export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'oklch'

/** A part of a color that a slider or a field can change. */
export type ColorChannel = 'hue' | 'saturation' | 'brightness' | 'alpha' | 'red' | 'green' | 'blue'

/**
 * A color as hue, saturation, brightness, and alpha. The hue is 0 to 360, saturation and
 * brightness are 0 to 100, and alpha is 0 to 1.
 */
export interface ColorHsba {
  readonly alpha: number
  readonly brightness: number
  readonly hue: number
  readonly saturation: number
}

/** What `onValueChange` receives next to the value text. */
export interface ColorDetails {
  /** The color as hue, saturation, brightness, and alpha. */
  color: ColorHsba
  /** The color as a hex string, whatever the format of the value is. */
  hex: string
}

/** The props that every part takes to work on its own, without a `ColorPanel` around it. */
export interface ColorValueProps {
  /**
   * Format of the value. Defaults to `hex`.
   * @default `'hex'`
   */
  format?: ColorFormat | undefined
  /**
   * Whether the color can be see-through. Defaults to `false`.
   * @default `false`
   */
  alpha?: boolean | undefined
  /** Controlled color, as any CSS color. Omit to let the part keep its own. */
  value?: string | undefined
  /**
   * Color at the start, in uncontrolled mode. Defaults to `#000000`.
   * @default `'#000000'`
   */
  defaultValue?: string | undefined
  /** Called with the new color and its details every time it changes. */
  onValueChange?: ((value: string, details: ColorDetails) => void) | undefined
}

/** Props for `ColorPanel`. */
export type ColorPanelRootProps = ColorValueProps & {
  /**
   * Stops people from changing the color.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** Parts, such as `ColorPanel.Area` and `ColorPanel.Slider`. */
  children?: ReactNode | undefined
}

/** Props for `ColorPanel.Area`. */
export type ColorAreaProps = Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> &
  ColorValueProps & {
    /**
     * Stops people from changing the color.
     * @default `false`
     */
    disabled?: boolean | undefined
    /**
     * Name for the saturation control. Defaults to `Saturation`.
     * @default `'Saturation'`
     */
    saturationLabel?: string | undefined
    /**
     * Name for the brightness control. Defaults to `Brightness`.
     * @default `'Brightness'`
     */
    brightnessLabel?: string | undefined
  }

/** Props for `ColorPanel.Slider`. */
export type ColorSliderProps = Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> &
  ColorValueProps & {
    /** The part of the color the slider changes. */
    channel: ColorChannel
    /**
     * Stops people from changing the color.
     * @default `false`
     */
    disabled?: boolean | undefined
    /**
     * Name of the slider. Defaults to the channel, such as `Hue`.
     * @default The channel's name
     */
    label?: string | undefined
    /**
     * Direction of the track. Defaults to `horizontal`.
     * @default `'horizontal'`
     */
    orientation?: 'horizontal' | 'vertical' | undefined
  }

/** Props for `ColorPanel.Wheel`. */
export type ColorWheelProps = Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> &
  ColorValueProps & {
    /**
     * Stops people from changing the color.
     * @default `false`
     */
    disabled?: boolean | undefined
    /**
     * Name of the wheel. Defaults to `Hue`.
     * @default `'Hue'`
     */
    label?: string | undefined
  }

/** Props for `ColorPanel.Input`. It takes the props of an input, except those that hold the value. */
export type ColorInputProps = Omit<
  InputProps,
  'defaultValue' | 'max' | 'min' | 'onChange' | 'step' | 'type' | 'value'
> &
  ColorValueProps & {
    /** Edit one channel as a number instead of the whole color as text. */
    channel?: ColorChannel | undefined
  }

/** Props for `ColorPanel.Swatches`. */
export type ColorSwatchesProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'children'
> &
  ColorValueProps & {
    /** The colors people can choose, as any CSS color. */
    colors: readonly string[]
    /**
     * Stops people from changing the color.
     * @default `false`
     */
    disabled?: boolean | undefined
    /**
     * Name of the group. Defaults to `Colors`.
     * @default `'Colors'`
     */
    label?: string | undefined
    /**
     * Name of each color for assistive technologies. Defaults to the color itself.
     * @default The color
     */
    getColorLabel?: ((color: string) => string) | undefined
  }

/** Props for `ColorPanel.EyeDropper`. It is a button, so it takes the props of a button. */
export type ColorEyeDropperProps = ButtonProps

/** Props for `ColorPanel.Preview`. It takes the props of a color swatch, except the color. */
export type ColorPanelPreviewProps = Omit<ColorSwatchProps, 'color'>
