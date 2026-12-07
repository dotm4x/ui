import { $getRoot } from 'lexical'
import { type ReactElement, useEffect, useState } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { useRichTextContext } from '../context.js'
import type { TRichTextPartProps } from '../types.js'

/** How many words and characters the document has. */
export function Footer({ className }: TRichTextPartProps): ReactElement {
  const { editor, labels } = useRichTextContext()
  const [content, setContent] = useState('')

  useEffect(() => {
    const count = () => {
      setContent(editor.read(() => $getRoot().getTextContent()))
    }

    count()

    return editor.registerUpdateListener(count)
  }, [editor])

  const words = content.split(/\s+/).filter(Boolean).length
  const characters = Array.from(content.replaceAll('\n', '')).length

  return (
    <div className={classNames('frontier-rich-text-editor__footer', className)}>
      <span>{labels.words(words)}</span>
      <span>{labels.characters(characters)}</span>
    </div>
  )
}
