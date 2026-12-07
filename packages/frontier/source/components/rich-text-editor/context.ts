import type { LexicalEditor } from 'lexical'
import { createContext, useContext } from 'react'

import type { TSelectionState } from './helpers/selection.js'
import type { TRichTextEditorLabels, TRichTextEditorProps, TRichTextFormat } from './types.js'

export interface TRichTextContextValue {
  editor: LexicalEditor
  format: TRichTextFormat
  labels: TRichTextEditorLabels
  selection: TSelectionState
  /** Whether there is a change to take back, or to make again. */
  history: { undo: boolean; redo: boolean }
  /** The document in the chosen format. */
  text: string
  /** Whether people may change the document now. */
  editable: boolean
  /** Whether the document is shown as its source text. */
  source: boolean
  toggleSource: () => void
  changeSource: (text: string) => void
  onImageUpload: TRichTextEditorProps['onImageUpload']
  placeholder: string
  /** What ties the editing area to its label and messages. */
  field: {
    id: string
    label: string | undefined
    labelledBy: string | undefined
    describedBy: string | undefined
    invalid: boolean
  }
}

export const richTextContext = createContext<TRichTextContextValue | null>(null)

export function useRichTextContext(): TRichTextContextValue {
  const context = useContext(richTextContext)

  if (!context) {
    throw new Error('RichTextEditor parts must be rendered inside RichTextEditor.')
  }

  return context
}
