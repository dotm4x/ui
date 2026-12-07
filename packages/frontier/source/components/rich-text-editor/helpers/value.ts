import { $generateHtmlFromNodes, $generateNodesFromDOM } from '@lexical/html'
import { $convertFromMarkdownString, $convertToMarkdownString } from '@lexical/markdown'
import {
  $createParagraphNode,
  $getRoot,
  $insertNodes,
  type EditorState,
  type LexicalEditor,
} from 'lexical'

import type { TRichTextFormat } from '../types.js'

import { transformers } from './transformers.js'

/** Whether nothing has been written: one empty paragraph. */
function $isEmpty(): boolean {
  const root = $getRoot()
  const first = root.getFirstChild()

  return (
    root.getChildrenSize() <= 1 &&
    (first === null || (first.getType() === 'paragraph' && root.getTextContent() === ''))
  )
}

/** The document as text in a format. An empty document is an empty string, except as JSON. */
export function readValue(editor: LexicalEditor, format: TRichTextFormat): string {
  if (format === 'json') {
    return JSON.stringify(editor.getEditorState().toJSON())
  }

  return editor.read(() => {
    if ($isEmpty()) {
      return ''
    }

    return format === 'markdown'
      ? $convertToMarkdownString(transformers)
      : $generateHtmlFromNodes(editor, null)
  })
}

/** Replaces the document with Markdown or HTML. It runs inside an update. */
export function $writeText(
  editor: LexicalEditor,
  format: Exclude<TRichTextFormat, 'json'>,
  value: string,
): void {
  const root = $getRoot()

  if (format === 'markdown') {
    $convertFromMarkdownString(value, transformers)
  } else {
    // Parsing runs no scripts, and only the elements the editor knows become part of it.
    const document = new DOMParser().parseFromString(value, 'text/html')
    const nodes = $generateNodesFromDOM(editor, document)
    root.clear().select()
    $insertNodes(nodes)
  }

  if (root.getChildrenSize() === 0) {
    root.append($createParagraphNode())
  }
}

/** A stored JSON document, or nothing if the text is not one. */
export function parseDocument(editor: LexicalEditor, value: string): EditorState | undefined {
  try {
    const state = editor.parseEditorState(value)

    return state.isEmpty() ? undefined : state
  } catch {
    return undefined
  }
}
