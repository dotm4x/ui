import { type ButtonHTMLAttributes, forwardRef, type ReactNode, useId, useState } from 'react'

import { ColorSwatch } from '../../content/color-swatch/index.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Stack } from '../../layout/stack/index.js'
import { Popover } from '../../overlays/popover/index.js'
import { ColorPanel } from '../color-panel/color-panel.js'
import type { ColorFormat } from '../color-panel/types.js'
import { Field } from '../field/field.js'

import { messages } from './messages.js'

import './color-picker.css'

/** Props for {@link ColorPicker}, in addition to native `button` attributes. */
export type ColorPickerProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'defaultValue' | 'type' | 'value'
> & {
  /** The color for controlled use. An empty string means none is chosen. */
  value?: string | undefined
  /**
   * The color at first, when uncontrolled.
   * @default `''`
   */
  defaultValue?: string | undefined
  /** Called with the color every time it changes. */
  onValueChange?: ((value: string) => void) | undefined
  /**
   * How the value is written.
   * @default `'hex'`
   */
  format?: ColorFormat | undefined
  /**
   * Lets the color be see-through.
   * @default `false`
   */
  alpha?: boolean | undefined
  /** Ready-made colors offered under the picker. */
  swatches?: readonly string[] | undefined
  /**
   * Shown while no color is chosen.
   * @default The word for `'Choose a color'` in the language
   */
  placeholder?: string | undefined
  /** Visible name of the field. */
  label?: ReactNode | undefined
  /** Help shown with the field. */
  description?: ReactNode | undefined
  /** Message that says what is wrong. It also marks the field as invalid. */
  error?: ReactNode | undefined
}

/**
 * A field that shows a color and opens a panel to change it. For the parts of a picker placed in
 * the page, use `ColorPanel`.
 */
export const ColorPicker = forwardRef<HTMLButtonElement, ColorPickerProps>(function ColorPicker(
  {
    'aria-describedby': describedBy,
    alpha = false,
    className,
    defaultValue = '',
    description,
    disabled = false,
    error,
    format = 'hex',
    id,
    label,
    name,
    onValueChange,
    placeholder: placeholderProp,
    swatches,
    value: controlled,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const placeholder = placeholderProp ?? text.chooseColor

  const generated = useId()
  const buttonId = id ?? `${generated}button`
  const descriptionId = `${generated}description`
  const errorId = `${generated}error`
  const [own, setOwn] = useState(defaultValue)
  const value = controlled ?? own
  const described = [describedBy, description ? descriptionId : '', error ? errorId : '']
    .filter(Boolean)
    .join(' ')

  const change = (next: string): void => {
    setOwn(next)
    onValueChange?.(next)
  }

  return (
    <Field className="m4x-color-picker" disabled={disabled} invalid={Boolean(error)}>
      {label && (
        <Field.Label className="m4x-color-picker__label" htmlFor={buttonId}>
          {label}
        </Field.Label>
      )}
      <Popover>
        <Popover.Trigger>
          <Field.Box
            ref={ref}
            className={['m4x-color-picker__trigger', className].filter(Boolean).join(' ')}
            render={
              <button
                {...props}
                id={buttonId}
                aria-describedby={described || undefined}
                aria-invalid={error ? true : undefined}
                disabled={disabled}
                type="button"
              />
            }
          >
            {value && <ColorSwatch aria-hidden="true" color={value} size="small" />}
            <span
              className="m4x-field__value m4x-color-picker__value"
              data-placeholder={value ? undefined : ''}
            >
              {value || placeholder}
            </span>
          </Field.Box>
        </Popover.Trigger>
        <Popover.Content align="start" aria-label={text.chooseColor}>
          <ColorPanel
            alpha={alpha}
            format={format}
            // A picker always points somewhere; nothing is chosen until it moves.
            value={value || '#808080'}
            onValueChange={change}
          >
            <Stack gap={3}>
              <ColorPanel.Area />
              <ColorPanel.Slider channel="hue" />
              {alpha && <ColorPanel.Slider channel="alpha" />}
              <ColorPanel.Input label={text.color} />
              {swatches && <ColorPanel.Swatches colors={[...swatches]} label={text.swatches} />}
            </Stack>
          </ColorPanel>
        </Popover.Content>
      </Popover>
      {name && <input disabled={disabled} name={name} type="hidden" value={value} />}
      {description && (
        <Field.Description className="m4x-color-picker__description" id={descriptionId}>
          {description}
        </Field.Description>
      )}
      {error && (
        <Field.Error match className="m4x-color-picker__error" id={errorId}>
          {error}
        </Field.Error>
      )}
    </Field>
  )
})
