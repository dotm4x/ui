import { forwardRef, type HTMLAttributes, useEffect, useId, useRef, useState } from 'react'

import { Check, SquarePen, X } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Button } from '../button/index.js'

import { messages } from './messages.js'

import './inline-edit.css'

export interface InlineEditLabels {
  cancel: string
  edit: string
  save: string
}

export type InlineEditProps = Omit<HTMLAttributes<HTMLSpanElement>, 'defaultValue' | 'onChange'> & {
  /** What is edited, such as `Project name`. It names the button and the field. */
  label: string
  /** Text, in controlled mode. */
  value?: string | undefined
  /**
   * Text to start with.
   * @default `''`
   */
  defaultValue?: string | undefined
  /** Called when a change is saved, not while typing. */
  onValueChange?: ((value: string) => void) | undefined
  /** Called when people leave without saving. */
  onCancel?: (() => void) | undefined
  /** Returns why a text cannot be saved, or nothing when it can. */
  validate?: ((value: string) => string | undefined) | undefined
  /**
   * Several lines, saved with Ctrl or Command and Enter.
   * @default `false`
   */
  multiline?: boolean | undefined
  /**
   * Text shown while empty. Defaults to `Empty`.
   * @default The word for `'Empty'` in the language
   */
  placeholder?: string | undefined
  /**
   * Keeps it from being used.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Shows the value without letting it change.
   * @default `false`
   */
  readOnly?: boolean | undefined
  /** Translations of the button names. */
  labels?: Partial<InlineEditLabels> | undefined
}

/**
 * Text that turns into a field where it is, to rename or correct it. Enter or
 * leaving the field saves, and Escape cancels. It takes the typography around it,
 * so it can sit inside a heading. It forwards its ref to the outer element.
 */
export const InlineEdit = forwardRef<HTMLSpanElement, InlineEditProps>(function InlineEdit(
  {
    className,
    defaultValue = '',
    disabled = false,
    label,
    labels,
    multiline = false,
    onCancel,
    onValueChange,
    placeholder: placeholderProp,
    readOnly = false,
    validate,
    value,
    ...props
  },
  ref,
) {
  const errorId = useId()
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
  const [draft, setDraft] = useState<string | null>(null)
  const [error, setError] = useState<string | undefined>(undefined)
  const trigger = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(false)
  const current = value ?? uncontrolledValue
  const text = useMessages(messages, labels)
  const placeholder = placeholderProp ?? text.placeholder
  const editing = draft !== null && !disabled && !readOnly

  useEffect(() => {
    if (!editing && restoreFocus.current) {
      restoreFocus.current = false
      trigger.current?.focus()
    }
  }, [editing])

  const close = (focus: boolean) => {
    restoreFocus.current = focus
    setDraft(null)
    setError(undefined)
  }

  const save = (focus: boolean) => {
    if (draft === null) {
      return
    }

    const reason = validate?.(draft)

    if (reason) {
      setError(reason)
      return
    }

    close(focus)

    if (draft !== current) {
      setUncontrolledValue(draft)
      onValueChange?.(draft)
    }
  }

  const cancel = () => {
    close(true)
    onCancel?.()
  }

  const Field = multiline ? 'textarea' : 'input'

  return (
    <span
      {...props}
      ref={ref}
      className={classNames('frontier-inline-edit', className)}
      data-editing={editing || undefined}
      onBlur={(event) => {
        props.onBlur?.(event)

        // Moving between the field and its buttons is not leaving.
        if (editing && !event.currentTarget.contains(event.relatedTarget)) {
          save(false)
        }
      }}
    >
      {editing ? (
        <>
          <Field
            // The field replaces the button that had focus, so it takes it.
            autoFocus
            className="frontier-inline-edit__field"
            aria-label={label}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            {...(multiline ? { rows: 3 } : { size: Math.max(draft.length, 4) })}
            value={draft}
            onFocus={(event) => {
              event.currentTarget.select()
            }}
            onChange={(event) => {
              setDraft(event.currentTarget.value)
              setError(undefined)
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) {
                return
              }

              if (event.key === 'Escape') {
                event.preventDefault()
                event.stopPropagation()
                cancel()
              } else if (event.key === 'Enter' && (!multiline || event.ctrlKey || event.metaKey)) {
                event.preventDefault()
                save(true)
              }
            }}
          />
          <span className="frontier-inline-edit__actions">
            <Button
              variant="ghost"
              size="icon-small"
              aria-label={text.save}
              onClick={() => {
                save(true)
              }}
            >
              <Check />
            </Button>
            <Button
              data-icon-press={undefined}
              variant="ghost"
              size="icon-small"
              aria-label={text.cancel}
              onClick={cancel}
            >
              <X />
            </Button>
          </span>
          {error && (
            <span className="frontier-inline-edit__error" id={errorId} role="alert">
              {error}
            </span>
          )}
        </>
      ) : (
        <button
          ref={trigger}
          type="button"
          className="frontier-inline-edit__view"
          aria-label={`${text.edit} ${label}: ${current || placeholder}`}
          disabled={disabled}
          aria-disabled={readOnly || undefined}
          data-empty={current === '' || undefined}
          onClick={() => {
            if (!readOnly) {
              setDraft(current)
            }
          }}
        >
          <span className="frontier-inline-edit__text">{current || placeholder}</span>
          {!readOnly && !disabled && <SquarePen />}
        </button>
      )}
    </span>
  )
})
