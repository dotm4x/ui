import { ContentEditable } from '@lexical/react/LexicalContentEditable'
import { type ReactElement, useEffect, useState } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { Textarea } from '../../textarea/index.js'
import { useRichTextContext } from '../context.js'
import type { RichTextPartProps } from '../types.js'

/** Where the document is written: formatted, or as its source text. */
export function Content({ className }: RichTextPartProps): ReactElement {
  const { changeSource, editable, field, labels, placeholder, source, text } = useRichTextContext()
  // The server does not know the document, so it cannot tell whether the placeholder shows. It is
  // drawn once the page is alive, which keeps the markup of both the same.
  const [alive, setAlive] = useState(false)

  useEffect(() => {
    setAlive(true)
  }, [])

  return (
    <div className={classNames('m4x-rich-text-editor__area', className)}>
      {source ? (
        <Textarea
          aria-label={labels.source}
          autoFocus
          autoSize
          className="m4x-rich-text-editor__source"
          readOnly={!editable}
          spellCheck={false}
          value={text}
          onChange={(event) => {
            changeSource(event.target.value)
          }}
        />
      ) : (
        <ContentEditable
          aria-describedby={field.describedBy}
          aria-invalid={field.invalid || undefined}
          aria-label={field.label}
          aria-labelledby={field.labelledBy}
          id={field.id}
          aria-multiline
          aria-placeholder={placeholder}
          aria-readonly={!editable || undefined}
          className="m4x-rich-text-editor__content"
          placeholder={
            alive ? (
              <div aria-hidden="true" className="m4x-rich-text-editor__placeholder">
                {placeholder}
              </div>
            ) : (
              // A function that gives nothing: Lexical wraps any other placeholder in a div.
              () => null
            )
          }
        />
      )}
    </div>
  )
}
