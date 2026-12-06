import { forwardRef, useId } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { selectEdgeRadioOnKeyDown } from '../../../internal/helpers/radio-edge-keys.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { ColorSwatch } from '../../color-swatch/color-swatch.js'
import { useColorControl } from '../context.js'
import { isSameColor, parseColor } from '../helpers/color.js'
import { messages } from '../messages.js'
import type { ColorSwatchesProps } from '../types.js'

import '../../../internal/styles/visually-hidden.css'

export const ColorPanelSwatches = forwardRef<HTMLDivElement, ColorSwatchesProps>(
  function ColorPanelSwatches(
    {
      alpha,
      className,
      colors,
      defaultValue,
      disabled,
      format,
      getColorLabel,
      label: labelProp,
      onKeyDown,
      onValueChange,
      value,
      ...props
    },
    ref,
  ) {
    const text = useMessages(messages)
    const label = labelProp ?? text.colors

    const name = useId()
    const control = useColorControl({
      alpha,
      defaultValue,
      disabled,
      format,
      onValueChange,
      value,
    })

    return (
      <div
        role="radiogroup"
        aria-label={label}
        {...props}
        ref={ref}
        className={classNames('frontier-color-swatches', className)}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          selectEdgeRadioOnKeyDown(event)
        }}
      >
        {/* One ring, which travels to the color chosen. */}
        <AnimatedHighlight
          followTargetShape
          attributes={['data-checked']}
          className="frontier-color-swatches__ring"
          selector=":scope > [data-checked]"
        />
        {colors.map((color) => (
          <label
            key={color}
            className="frontier-color-swatches__item"
            data-checked={isSameColor(color, control.value) ? '' : undefined}
          >
            <input
              aria-label={getColorLabel?.(color) ?? color}
              checked={isSameColor(color, control.value)}
              className="frontier-color-swatches__input frontier-visually-hidden"
              disabled={control.disabled}
              name={name}
              type="radio"
              value={color}
              onChange={() => {
                const parsed = parseColor(color)
                if (parsed) {
                  control.setColor(parsed)
                }
              }}
            />
            <ColorSwatch
              aria-hidden="true"
              className="frontier-color-swatches__swatch"
              color={color}
            />
          </label>
        ))}
      </div>
    )
  },
)
