import { $isCodeNode } from '@lexical/code-core'
import { $isLinkNode } from '@lexical/link'
import { $isListItemNode, $isListNode } from '@lexical/list'
import { $isHeadingNode, $isQuoteNode } from '@lexical/rich-text'
import { $getSelectionStyleValueForProperty } from '@lexical/selection'
import { $isTableNode } from '@lexical/table'
import { $findMatchingParent } from '@lexical/utils'
import { $getSelection, $isElementNode, $isRangeSelection, type LexicalNode } from 'lexical'

import type { RichTextAlign, RichTextBlock, RichTextMark } from '../types.js'

export const marks: readonly RichTextMark[] = [
  'bold',
  'italic',
  'underline',
  'strikethrough',
  'code',
]

/** What the selected text is, which the controls show. */
export interface SelectionState {
  readonly align: RichTextAlign
  readonly block: RichTextBlock
  readonly color: string
  readonly highlight: string
  readonly inTable: boolean
  readonly link: string
  readonly marks: readonly RichTextMark[]
}

export const emptySelection: SelectionState = {
  align: 'left',
  block: 'paragraph',
  color: '',
  highlight: '',
  inTable: false,
  link: '',
  marks: [],
}

const headings: { [tag: string]: RichTextBlock | undefined } = {
  h1: 'h1',
  h2: 'h2',
}

function $getBlock(block: LexicalNode): RichTextBlock {
  if ($isListItemNode(block)) {
    const list = block.getParent()

    return $isListNode(list) ? list.getListType() : 'paragraph'
  }

  if ($isHeadingNode(block)) {
    // Deeper headings show as the third level, the last one the controls offer.
    return headings[block.getTag()] ?? 'h3'
  }

  if ($isQuoteNode(block)) {
    return 'quote'
  }

  return $isCodeNode(block) ? 'code' : 'paragraph'
}

export function $readSelection(): SelectionState {
  const selection = $getSelection()

  if (!$isRangeSelection(selection)) {
    return emptySelection
  }

  const anchor = selection.anchor.getNode()
  const block =
    $findMatchingParent(anchor, (node) => $isElementNode(node) && !node.isInline()) ?? anchor
  const link = $findMatchingParent(anchor, $isLinkNode)
  const format = $isElementNode(block) ? block.getFormatType() : ''

  return {
    align: format === 'center' || format === 'right' ? format : 'left',
    block: $getBlock(block),
    color: $getSelectionStyleValueForProperty(selection, 'color', ''),
    highlight: $getSelectionStyleValueForProperty(selection, 'background-color', ''),
    inTable: $findMatchingParent(anchor, $isTableNode) !== null,
    link: $isLinkNode(link) ? link.getURL() : '',
    marks: marks.filter((mark) => selection.hasFormat(mark)),
  }
}
