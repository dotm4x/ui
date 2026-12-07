import { Slider as BaseSlider } from '@base-ui/react/slider'
import {
  type CSSProperties,
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
  useState,
} from 'react'

import { ChevronLeft, ChevronRight } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import type { CssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import { getPressMoveProps } from '../../internal/helpers/press-move.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { messages } from './messages.js'

import './image-compare.css'

/**
 * Axis along which the divider moves: `horizontal` has `before` on the left of an upright line, and
 * `vertical` has it above a flat one.
 */
export type ImageCompareOrientation = 'horizontal' | 'vertical'

/** Props for two pictures laid over each other, with a divider that people drag. */
export type ImageCompareProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'defaultValue' | 'onChange'
> & {
  /** What shows after the divider, usually an `img`. It gives the component its size. */
  after: ReactNode
  /** What shows before the divider, laid over `after` and cut to its size. */
  before: ReactNode
  /**
   * Where the divider starts, from 0 to 100, in uncontrolled mode.
   * @default `50`
   */
  defaultPosition?: number | undefined
  /**
   * Keeps the divider where it is.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Writes the position for screen readers. Defaults to `50% before`.
   * @default `'50% before'`
   */
  getValueText?: ((position: number) => string) | undefined
  /**
   * Name of the divider for screen readers.
   * @default The word for `'Comparison'` in the language
   */
  label?: string | undefined
  /** Called with the position every time people move the divider. */
  onPositionChange?: ((position: number) => void) | undefined
  /**
   * Axis along which the divider moves. Defaults to `horizontal`.
   * @default `'horizontal'`
   */
  orientation?: ImageCompareOrientation | undefined
  /** Where the divider is, from 0 to 100, in controlled mode. */
  position?: number | undefined
}

function getDefaultValueText(position: number): string {
  return `${String(Math.round(position))}% before`
}

function clamp(position: number): number {
  return Math.min(Math.max(position, 0), 100)
}

/**
 * Compares two pictures of the same thing: a divider shows more of one or of the other. People drag
 * it, press anywhere on the picture, or move it with the arrow keys. It forwards its ref to the
 * outer element. It is built on the Base UI slider.
 */
export const ImageCompare = forwardRef<HTMLDivElement, ImageCompareProps>(function ImageCompare(
  {
    after,
    before,
    className,
    defaultPosition = 50,
    disabled = false,
    getValueText = getDefaultValueText,
    label: labelProp,
    onPositionChange,
    orientation = 'horizontal',
    position,
    style,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const label = labelProp ?? text.comparison

  const [internal, setInternal] = useState(defaultPosition)
  const current = clamp(position ?? internal)
  const vertical = orientation === 'vertical'
  // The vertical slider counts from the bottom, and the position counts from the top.
  const flip = (value: number): number => (vertical ? 100 - value : value)
  const inlineStyle: CSSProperties & CssCustomProperties = {
    ...style,
    '--_image-compare-position': `${String(current)}%`,
  }

  return (
    <BaseSlider.Root<number>
      {...props}
      {...getPressMoveProps(props)}
      ref={ref}
      className={classNames(
        'frontier-image-compare',
        `frontier-image-compare--${orientation}`,
        className,
      )}
      disabled={disabled}
      max={100}
      min={0}
      orientation={orientation}
      style={inlineStyle}
      value={flip(current)}
      onValueChange={(value) => {
        const next = flip(value)

        if (position === undefined) {
          setInternal(next)
        }

        onPositionChange?.(next)
      }}
    >
      <div className="frontier-image-compare__after">{after}</div>
      <div className="frontier-image-compare__before">{before}</div>
      <BaseSlider.Control className="frontier-image-compare__control">
        <BaseSlider.Track className="frontier-image-compare__track">
          <BaseSlider.Thumb
            aria-label={label}
            className="frontier-image-compare__thumb"
            getAriaValueText={(_formatted, value) => getValueText(flip(value))}
          >
            <span aria-hidden="true" className="frontier-image-compare__handle">
              <ChevronLeft />
              <ChevronRight />
            </span>
          </BaseSlider.Thumb>
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  )
})
