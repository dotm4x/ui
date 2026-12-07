import { Slider as BaseSlider } from '@base-ui/react/slider'
import { forwardRef } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import type { CssCustomProperties } from '../../../internal/helpers/css-custom-properties.js'
import { getPressMoveProps } from '../../../internal/helpers/press-move.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { useColorControl } from '../context.js'
import {
  getChannelGradient,
  getChannelRange,
  getChannelValue,
  setChannelValue,
} from '../helpers/color.js'
import { messages } from '../messages.js'
import type { ColorChannel, ColorSliderProps } from '../types.js'

function getValueText(channel: ColorChannel, value: number): string {
  const rounded = String(Math.round(value))

  if (channel === 'alpha' || channel === 'saturation' || channel === 'brightness') {
    return `${rounded}%`
  }

  return rounded
}

/**
 * A slider for one channel of the color. Base UI handles the dragging and the keyboard, as it does
 * for `Slider`; this part adds the track that shows the channel from its lowest to its highest value.
 */
export const ColorPanelSlider = forwardRef<HTMLDivElement, ColorSliderProps>(
  function ColorPanelSlider(
    {
      alpha,
      channel,
      className,
      defaultValue,
      disabled,
      format,
      label,
      onValueChange,
      orientation = 'horizontal',
      style,
      value,
      ...props
    },
    ref,
  ) {
    const text = useMessages(messages)
    const {
      color,
      disabled: disabledState,
      setColor,
    } = useColorControl({
      alpha: alpha ?? channel === 'alpha',
      defaultValue,
      disabled,
      format,
      onValueChange,
      value,
    })
    const { max, min, step } = getChannelRange(channel)
    const customProperties: CssCustomProperties = {
      '--_gradient': getChannelGradient(
        color,
        channel,
        orientation === 'vertical' ? 'top' : 'right',
      ),
    }

    return (
      <BaseSlider.Root<number>
        {...props}
        {...getPressMoveProps(props)}
        ref={ref}
        className={classNames(
          'frontier-color-slider',
          `frontier-color-slider--${orientation}`,
          className,
        )}
        data-channel={channel}
        disabled={disabledState}
        max={max}
        min={min}
        orientation={orientation}
        step={step}
        style={{ ...customProperties, ...style }}
        value={Math.round(getChannelValue(color, channel))}
        onValueChange={(next) => {
          setColor(setChannelValue(color, channel, next))
        }}
      >
        <BaseSlider.Control className="frontier-color-slider__control">
          <BaseSlider.Track className="frontier-color-slider__track">
            <BaseSlider.Thumb
              aria-label={label ?? text[channel]}
              className="frontier-color-slider__thumb"
              getAriaValueText={(_formatted, thumbValue) => getValueText(channel, thumbValue)}
            />
          </BaseSlider.Track>
        </BaseSlider.Control>
      </BaseSlider.Root>
    )
  },
)
