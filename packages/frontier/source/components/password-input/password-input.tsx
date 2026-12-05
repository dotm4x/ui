import { forwardRef, useId, useState } from 'react'

import { Eye, EyeOff, MorphIcon } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { Button } from '../button/button.js'
import { Input, type TInputProps } from '../input/input.js'

import './password-input.css'

/** Props for a field where people write a password, which they can show. */
export type TPasswordInputProps = Omit<
  TInputProps,
  'trailingIcon' | 'trailingIconInteractive' | 'type'
> & {
  /**
   * Name of the button while the password is shown. Defaults to `Hide password`.
   * @default `'Hide password'`
   */
  hideLabel?: string | undefined
  /**
   * Name of the button while the password is hidden. Defaults to `Show password`.
   * @default `'Show password'`
   */
  showLabel?: string | undefined
} & {
  /**
   * What the browser fills the field with.
   * @default `'current-password'`
   */
  autoComplete?: TInputProps['autoComplete'] | undefined
}

/**
 * Renders an `Input` for a password, with a button that shows and hides what was written. Pass
 * `autoComplete="new-password"` when people choose a new one, so that password managers offer one.
 * It forwards its ref to the native input.
 */
export const PasswordInput = forwardRef<HTMLInputElement, TPasswordInputProps>(
  function PasswordInput(
    {
      autoComplete = 'current-password',
      className,
      hideLabel = 'Hide password',
      id,
      showLabel = 'Show password',
      ...props
    },
    ref,
  ) {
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
        className={classNames('frontier-password-input', className)}
        id={inputId}
        trailingIconInteractive
        type={visible ? 'text' : 'password'}
        trailingIcon={
          <Button
            aria-controls={inputId}
            aria-label={visible ? hideLabel : showLabel}
            className="frontier-password-input__toggle"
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
