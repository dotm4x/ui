import { HistoryExtension } from '@lexical/history'
import { LinkNode } from '@lexical/link'
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext'
import { MarkdownShortcutPlugin } from '@lexical/react/LexicalMarkdownShortcutPlugin'
import { useExtensionSignalValue } from '@lexical/react/useExtensionSignalValue'
import { $createParagraphNode, $getRoot, type LexicalEditor } from 'lexical'
import { type ReactElement, type ReactNode, useEffect, useRef, useState } from 'react'

import { richTextContext, type TRichTextContextValue } from '../context.js'
import { isSafeLink } from '../helpers/safe-url.js'
import { $readSelection, emptySelection } from '../helpers/selection.js'
import { transformers } from '../helpers/transformers.js'
import { $writeText, parseDocument, readValue } from '../helpers/value.js'
import type { TRichTextFormat } from '../types.js'

/** Marks the updates that load a document, which are not changes people made. */
const loadTag = 'frontier-load'

function load(editor: LexicalEditor, format: TRichTextFormat, value: string): void {
  const tag = [loadTag, 'skip-dom-selection']

  if (format !== 'json') {
    editor.update(
      () => {
        $writeText(editor, format, value)
      },
      { tag },
    )
    return
  }

  const state = parseDocument(editor, value)

  if (state) {
    editor.setEditorState(state, { tag: loadTag })
  } else if (value === '') {
    editor.update(
      () => {
        $getRoot().clear().append($createParagraphNode())
      },
      { tag },
    )
  }
}

type TProviderProps = Pick<
  TRichTextContextValue,
  'field' | 'format' | 'labels' | 'onImageUpload' | 'placeholder'
> & {
  children: ReactNode
  editable: boolean
  value: string | undefined
  defaultValue: string
  onValueChange: ((value: string) => void) | undefined
  onTextChange: (text: string) => void
}

/** Keeps the editor and its owner on the same document, and tells the parts about it. */
export function Provider({
  children,
  defaultValue,
  editable,
  format,
  onTextChange,
  onValueChange,
  value,
  ...shared
}: TProviderProps): ReactElement {
  const [editor] = useLexicalComposerContext()
  const [text, setText] = useState(value ?? defaultValue)
  const [source, setSource] = useState(false)
  const [selection, setSelection] = useState(emptySelection)
  const undoable = useExtensionSignalValue(HistoryExtension, 'canUndo')
  const redoable = useExtensionSignalValue(HistoryExtension, 'canRedo')
  // The document the owner knows. JSON is loaded after mounting, so nothing is known of it yet.
  const known = useRef(format === 'json' ? undefined : (value ?? defaultValue))
  const initial = useRef(value ?? defaultValue)
  const callbacks = useRef({ onTextChange, onValueChange })
  callbacks.current = { onTextChange, onValueChange }

  useEffect(() => {
    editor.setEditable(editable)
  }, [editable, editor])

  useEffect(() => {
    const next = value ?? (known.current === undefined ? initial.current : undefined)

    if (next === undefined || next === known.current) {
      return
    }

    known.current = next
    setText(next)
    callbacks.current.onTextChange(next)
    load(editor, format, next)
  }, [editor, format, value])

  useEffect(() => {
    const removals = [
      editor.registerUpdateListener(({ dirtyElements, dirtyLeaves, editorState, tags }) => {
        setSelection(editorState.read($readSelection, { editor }))

        if (tags.has(loadTag) || (dirtyElements.size === 0 && dirtyLeaves.size === 0)) {
          return
        }

        const next = readValue(editor, format)

        if (next !== known.current) {
          known.current = next
          setText(next)
          callbacks.current.onTextChange(next)
          callbacks.current.onValueChange?.(next)
        }
      }),
      // A link that could run code, from a stored or pasted document, is left as its text.
      editor.registerNodeTransform(LinkNode, (link) => {
        if (!isSafeLink(link.getURL())) {
          for (const child of link.getChildren()) {
            link.insertBefore(child)
          }

          link.remove()
        }
      }),
    ]

    return () => {
      removals.forEach((remove) => {
        remove()
      })
    }
  }, [editor, format])

  const toggleSource = () => {
    // The text typed by hand becomes the document as the source closes.
    if (source) {
      load(editor, format, text)
    }

    setSource(!source)
  }

  const changeSource = (next: string) => {
    known.current = next
    setText(next)
    callbacks.current.onTextChange(next)
    callbacks.current.onValueChange?.(next)
  }

  return (
    <richTextContext.Provider
      value={{
        ...shared,
        changeSource,
        editable,
        editor,
        format,
        history: { undo: undoable, redo: redoable },
        selection,
        source,
        text,
        toggleSource,
      }}
    >
      {children}
      <MarkdownShortcutPlugin transformers={transformers} />
    </richTextContext.Provider>
  )
}
