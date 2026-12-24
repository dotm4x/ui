import {
  type ChangeEvent,
  forwardRef,
  type KeyboardEvent,
  type ReactNode,
  useRef,
  useState,
} from 'react'

import { Search, X } from '../../../icons/index.js'
import { Button } from '../../actions/button/button.js'
import { Spinner } from '../../feedback/spinner/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Input, type InputProps } from '../input/index.js'

import { messages } from './messages.js'

import './search-field.css'

/** Props for `SearchField`, in addition to those of `Input`. */
export type SearchFieldProps = Omit<
  InputProps,
  'defaultValue' | 'leadingIcon' | 'trailingIcon' | 'type' | 'value'
> & {
  /** The text when it is not controlled. */
  defaultValue?: string | undefined
  /** The text, when controlled. */
  value?: string | undefined
  /** Called with the text whenever it changes, typed or cleared. */
  onValueChange?: ((value: string) => void) | undefined
  /** Called with the text when Enter is pressed. */
  onSubmit?: ((value: string) => void) | undefined
  /** Shows a spinner in place of the clear button while the results load. */
  loading?: boolean | undefined
  /** A key hint shown while the field is empty, such as `⌘K`. */
  shortcut?: string | undefined
}

/**
 * A search input with its icon, a clear button, and a spinner while results load. Escape clears
 * it when it has text, and Enter submits it.
 */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  {
    className,
    defaultValue = '',
    loading = false,
    shortcut,
    value: valueProp,
    onChange,
    onKeyDown,
    onSubmit,
    onValueChange,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const [uncontrolled, setUncontrolled] = useState(defaultValue)
  const inputRef = useRef<HTMLInputElement>(null)
  const value = valueProp ?? uncontrolled

  function change(next: string): void {
    if (valueProp === undefined) {
      setUncontrolled(next)
    }

    onValueChange?.(next)
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>): void {
    onChange?.(event)
    change(event.target.value)
  }

  function clear(): void {
    const element = inputRef.current

    if (element) {
      const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')
      descriptor?.set?.call(element, '')
      element.dispatchEvent(new Event('input', { bubbles: true }))
      element.focus()
    } else {
      change('')
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    onKeyDown?.(event)

    if (event.defaultPrevented) {
      return
    }

    // Escape with no text is left alone, so it still closes a dialog around the field.
    if (event.key === 'Escape' && value !== '') {
      event.preventDefault()
      clear()
    } else if (event.key === 'Enter') {
      if (event.nativeEvent.isComposing) {
        return
      }

      if (onSubmit) {
        event.preventDefault()
        onSubmit(value)
      }
    }
  }

  let trailing: ReactNode = null

  if (loading) {
    trailing = <Spinner aria-hidden="true" size="small" />
  } else if (value !== '') {
    trailing = (
      <Button aria-label={text.clear} size="icon-small" variant="ghost" onClick={clear}>
        <X aria-hidden="true" />
      </Button>
    )
  } else if (shortcut) {
    trailing = (
      <span aria-hidden="true" className="m4x-search-field__shortcut">
        {shortcut}
      </span>
    )
  }

  return (
    <Input
      aria-label={text.search}
      {...props}
      ref={(element: HTMLInputElement | null) => {
        inputRef.current = element

        if (typeof ref === 'function') {
          ref(element)
        } else if (ref) {
          ref.current = element
        }
      }}
      aria-busy={loading || undefined}
      className={classNames('m4x-search-field', className)}
      leadingIcon={<Search aria-hidden="true" />}
      trailingIcon={trailing}
      trailingIconInteractive={value !== ''}
      type="search"
      value={value}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
    />
  )
})
