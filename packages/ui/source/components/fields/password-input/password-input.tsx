import { forwardRef, useId, useState } from 'react'

import { Eye, EyeOff, MorphIcon } from '../../../icons/index.js'
import { Button } from '../../actions/button/button.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Input, type InputProps } from '../input/input.js'

import { messages } from './messages.js'

import './password-input.css'

/** Props for a field where people write a password, which they can show. */
export type PasswordInputProps = Omit<
  InputProps,
  'trailingIcon' | 'trailingIconInteractive' | 'type'
> & {
  /**
   * Name of the button while the password is shown. Defaults to `Hide password`, translated.
   * @default The word for `'Hide password'` in the language
   */
  hideLabel?: string | undefined
  /**
   * Name of the button while the password is hidden. Defaults to `Show password`, translated.
   * @default The word for `'Show password'` in the language
   */
  showLabel?: string | undefined
} & {
  /**
   * What the browser fills the field with.
   * @default `'current-password'`
   */
  autoComplete?: InputProps['autoComplete'] | undefined
}

/**
 * Renders an `Input` for a password, with a button that shows and hides what was written. Pass
 * `autoComplete="new-password"` when people choose a new one, so that password managers offer one.
 * It forwards its ref to the native input.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    {
      autoComplete = 'current-password',
      className,
      hideLabel: hideLabelProp,
      id,
      showLabel: showLabelProp,
      ...props
    },
    ref,
  ) {
    const text = useMessages(messages)
    const hideLabel = hideLabelProp ?? text.hide
    const showLabel = showLabelProp ?? text.show

    const generatedId = useId()
    const inputId = id ?? generatedId
    const [visible, setVisible] = useState(false)

    return (
      <Input
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        {...props}
        ref={ref}
        autoComplete={autoComplete}
        className={classNames('m4x-password-input', className)}
        id={inputId}
        trailingIconInteractive
        type={visible ? 'text' : 'password'}
        trailingIcon={
          <Button
            aria-controls={inputId}
            aria-label={visible ? hideLabel : showLabel}
            className="m4x-password-input__toggle"
            disabled={props.disabled === true}
            size="icon-small"
            variant="ghost"
            onClick={() => {
              setVisible(!visible)
            }}
          >
            <MorphIcon icon={visible ? EyeOff : Eye} />
          </Button>
        }
      />
    )
  },
)
