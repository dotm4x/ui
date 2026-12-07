import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'

import { X } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Field } from '../field/field.js'

import { messages } from './messages.js'

import '../../internal/styles/chip.css'
import '../../internal/styles/visually-hidden.css'
import './tags-input.css'

/** Props for a field where people write several tags. */
export type TagsInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'defaultValue' | 'onChange' | 'type' | 'value'
> & {
  /**
   * Tags at the start, in uncontrolled mode.
   * @default `[]`
   */
  defaultValue?: readonly string[] | undefined
  /** Helper text associated with the field for assistive technologies. */
  description?: ReactNode | undefined
  /** Error message associated with the field; also marks it as invalid. */
  error?: ReactNode | undefined
  /**
   * Marks the field as invalid even when no error is displayed.
   * @default `false`
   */
  invalid?: boolean | undefined
  /** Visible label of the field. */
  label?: ReactNode | undefined
  /** Most tags the field accepts. */
  max?: number | undefined
  /** Called with the tags every time one is added or removed. */
  onValueChange?: ((value: readonly string[]) => void) | undefined
  /**
   * Names the button that removes a tag. Defaults to `Remove design`.
   * @default `Remove` and the tag, in the language
   */
  getRemoveLabel?: ((tag: string) => string) | undefined
  /** Tags in controlled mode. */
  value?: readonly string[] | undefined
} & {
  /**
   * Sends one form value for each tag under this name.
   */
  name?: InputHTMLAttributes<HTMLInputElement>['name'] | undefined
}

/** A comma or a line break ends a tag, also in pasted text. */
const separator = /[,\n]/

const modifiers = new Set(['Alt', 'Control', 'Meta', 'Shift'])

/**
 * Renders a field where people write tags: Enter or a comma turns the text into a chip, and each
 * chip has a button that removes it. Backspace in the empty field removes the last one, and
 * Ctrl or Command with A selects them all. Repeated and empty tags are ignored. It forwards its ref
 * to the native input.
 */
export const TagsInput = forwardRef<HTMLInputElement, TagsInputProps>(function TagsInput(
  {
    'aria-describedby': ariaDescribedBy,
    className,
    defaultValue = [],
    description,
    disabled = false,
    error,
    form,
    getRemoveLabel: getRemoveLabelProp,
    invalid = false,
    label,
    max,
    name,
    onBlur,
    onKeyDown,
    onPaste,
    onValueChange,
    readOnly = false,
    required,
    value,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const getRemoveLabel = getRemoveLabelProp ?? text.remove

  const inputRef = useRef<HTMLInputElement>(null)
  useImperativeHandle<HTMLInputElement | null, HTMLInputElement | null>(
    ref,
    () => inputRef.current,
    [],
  )
  const descriptionId = useId()
  const errorId = useId()
  const [internal, setInternal] = useState<readonly string[]>(defaultValue)
  const [draft, setDraft] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const tags = value ?? internal
  const invalidState = invalid || Boolean(error)
  const editable = !disabled && !readOnly
  const [allSelected, setAllSelected] = useState(false)
  const selected = allSelected && editable && tags.length > 0
  const describedBy = [ariaDescribedBy, description && descriptionId, error && errorId]
    .filter(Boolean)
    .join(' ')

  // shortcut: the announcements are English only, add a prop for them when someone translates.
  function change(next: readonly string[], message: string): void {
    if (value === undefined) {
      setInternal(next)
    }

    setAnnouncement(message)
    onValueChange?.(next)
  }

  /** Adds each text as a tag. Returns the texts that did not fit under `max`. */
  function add(texts: readonly string[]): readonly string[] {
    const fresh = [...new Set(texts.map((text) => text.trim()))].filter(
      (text) => text !== '' && !tags.includes(text),
    )
    const room = max === undefined ? fresh.length : Math.max(0, max - tags.length)
    const added = fresh.slice(0, room)

    if (added.length > 0) {
      change([...tags, ...added], text.added(added.join(', ')))
    }

    return fresh.slice(room)
  }

  function remove(tag: string): void {
    change(
      tags.filter((current) => current !== tag),
      text.removed(tag),
    )
  }

  /** Adds the texts as tags. The field keeps what did not fit, then what is still being written. */
  function commit(texts: readonly string[], rest?: string): void {
    const left = add(texts)
    setDraft((rest === undefined ? left : [...left, rest]).join(','))
  }

  return (
    <Field
      data-invalid={invalidState || undefined}
      data-readonly={readOnly ? true : undefined}
      disabled={disabled}
      invalid={invalidState}
    >
      {label && <Field.Label>{label}</Field.Label>}
      <Field.Box
        className="frontier-tags-input"
        onPointerDown={() => {
          setAllSelected(false)
        }}
        onClick={(event) => {
          // A press on the empty part of the box goes to the field.
          if (event.target === event.currentTarget) {
            inputRef.current?.focus()
          }
        }}
      >
        {tags.map((tag) => (
          <span
            key={tag}
            className="frontier-tags-input__tag frontier-chip"
            data-selected={selected || undefined}
          >
            <span className="frontier-tags-input__text">{tag}</span>
            {editable && (
              <button
                aria-label={getRemoveLabel(tag)}
                className="frontier-tags-input__remove"
                type="button"
                onClick={() => {
                  remove(tag)
                  inputRef.current?.focus()
                }}
              >
                <X aria-hidden="true" />
              </button>
            )}
          </span>
        ))}
        <Field.Control
          {...props}
          ref={inputRef}
          aria-describedby={describedBy || undefined}
          aria-invalid={invalidState || undefined}
          className={classNames('frontier-tags-input__input', className)}
          disabled={disabled}
          readOnly={readOnly}
          required={required === true && tags.length === 0}
          type="text"
          value={draft}
          onBlur={(event) => {
            onBlur?.(event)
            setAllSelected(false)

            if (editable) {
              commit(draft.split(separator))
            }
          }}
          onChange={(event) => {
            setAllSelected(false)
            const parts = event.currentTarget.value.split(separator)
            const rest = parts.pop() ?? ''

            if (parts.length === 0) {
              setDraft(rest)
            } else {
              commit(parts, rest)
            }
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event)

            if (event.defaultPrevented || !editable || event.nativeEvent.isComposing) {
              return
            }

            const command = (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey

            if (command && event.key.toLowerCase() === 'a') {
              const { selectionEnd, selectionStart } = event.currentTarget
              const textSelected = selectionStart === 0 && selectionEnd === draft.length

              // The first press selects the written text, as in any field. The next one, the tags.
              if (tags.length > 0 && (draft === '' || textSelected)) {
                event.preventDefault()
                setAllSelected(true)
                setAnnouncement(text.selectedAll)
              }

              return
            }

            if (selected && !modifiers.has(event.key)) {
              setAllSelected(false)

              if (event.key === 'Backspace' || event.key === 'Delete') {
                event.preventDefault()
                setDraft('')
                change([], text.removedAll)

                return
              }

              // Escape only drops the selection, it does not also close what holds the field.
              if (event.key === 'Escape') {
                event.preventDefault()
                event.stopPropagation()

                return
              }
            }

            // With nothing written, Enter is left alone so it still sends the form.
            if (event.key === 'Enter' && draft.trim() !== '') {
              event.preventDefault()
              commit(draft.split(separator))
            } else if (event.key === 'Backspace' && draft === '') {
              const last = tags.at(-1)
              if (last !== undefined) {
                event.preventDefault()
                remove(last)
              }
            }
          }}
          onPaste={(event) => {
            onPaste?.(event)
            setAllSelected(false)
            const text = event.clipboardData.getData('text')

            // An input drops line breaks, so text with several tags is read from the clipboard.
            if (!event.defaultPrevented && editable && separator.test(text)) {
              event.preventDefault()
              const { selectionEnd, selectionStart, value: written } = event.currentTarget
              const before = written.slice(0, selectionStart ?? written.length)
              const after = written.slice(selectionEnd ?? written.length)
              commit(`${before}${text}${after}`.split(separator))
            }
          }}
        />
      </Field.Box>
      {description && <Field.Description id={descriptionId}>{description}</Field.Description>}
      {error && (
        <Field.Error id={errorId} match aria-live="polite">
          {error}
        </Field.Error>
      )}
      {name !== undefined &&
        tags.map((tag) => (
          <input key={tag} disabled={disabled} form={form} name={name} type="hidden" value={tag} />
        ))}
      <span aria-live="polite" className="frontier-visually-hidden" role="status">
        {announcement}
      </span>
    </Field>
  )
})
