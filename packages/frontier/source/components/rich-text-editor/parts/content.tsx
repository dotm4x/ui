import { ContentEditable } from '@lexical/react/LexicalContentEditable'
import type { ReactElement } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { Textarea } from '../../textarea/index.js'
import { useRichTextContext } from '../context.js'
import type { TRichTextPartProps } from '../types.js'

/** Where the document is written: formatted, or as its source text. */
export function Content({ className }: TRichTextPartProps): ReactElement {
  const { changeSource, editable, field, labels, placeholder, source, text } = useRichTextContext()

  return (
    <div className={classNames('frontier-rich-text-editor__area', className)}>
      {source ? (
        <Textarea
          aria-label={labels.source}
          autoFocus
          autoSize
          className="frontier-rich-text-editor__source"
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
          className="frontier-rich-text-editor__content"
          placeholder={
            <div aria-hidden="true" className="frontier-rich-text-editor__placeholder">
              {placeholder}
            </div>
          }
        />
      )}
    </div>
  )
}
