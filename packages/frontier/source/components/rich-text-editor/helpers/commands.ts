import { $createCodeNode } from '@lexical/code-core'
import { INSERT_HORIZONTAL_RULE_COMMAND } from '@lexical/extension'
import {
  INSERT_CHECK_LIST_COMMAND,
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  REMOVE_LIST_COMMAND,
} from '@lexical/list'
import { $createHeadingNode, $createQuoteNode } from '@lexical/rich-text'
import { $patchStyleText, $setBlocksType } from '@lexical/selection'
import { INSERT_TABLE_COMMAND } from '@lexical/table'
import { $insertNodeToNearestRoot } from '@lexical/utils'
import {
  $createParagraphNode,
  $getRoot,
  $getSelection,
  $isElementNode,
  $isRangeSelection,
  $isTextNode,
  type ElementNode,
  type LexicalEditor,
  type RangeSelection,
} from 'lexical'

import type { TRichTextBlock } from '../types.js'

import { $createImageNode } from './image-node.js'

/** Runs an update on the selected text, or at the end of a document nobody has pointed at. */
export function updateSelection(
  editor: LexicalEditor,
  update: (selection: RangeSelection) => void,
): void {
  editor.update(() => {
    if ($getSelection() === null) {
      $getRoot().selectEnd()
    }

    const selection = $getSelection()

    if ($isRangeSelection(selection)) {
      update(selection)
    }
  })
}

const listCommands = {
  bullet: INSERT_UNORDERED_LIST_COMMAND,
  check: INSERT_CHECK_LIST_COMMAND,
  number: INSERT_ORDERED_LIST_COMMAND,
}

type TPlainBlock = Exclude<TRichTextBlock, 'bullet' | 'check' | 'number'>

const blockNodes: { [block in TPlainBlock]: () => ElementNode } = {
  paragraph: () => $createParagraphNode(),
  h1: () => $createHeadingNode('h1'),
  h2: () => $createHeadingNode('h2'),
  h3: () => $createHeadingNode('h3'),
  quote: () => $createQuoteNode(),
  code: () => $createCodeNode(),
}

/** Turns the selected blocks into another kind. `current` is the kind they are now. */
export function setBlock(
  editor: LexicalEditor,
  block: TRichTextBlock,
  current: TRichTextBlock,
): void {
  // A selection must exist before a list command can act on it.
  updateSelection(editor, () => undefined)

  if (block === 'bullet' || block === 'check' || block === 'number') {
    editor.dispatchCommand(listCommands[block], undefined)
    return
  }

  if (current === 'bullet' || current === 'check' || current === 'number') {
    editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined)
  }

  updateSelection(editor, (selection) => {
    $setBlocksType(selection, blockNodes[block])
  })
}

export function insertRule(editor: LexicalEditor): void {
  updateSelection(editor, () => undefined)
  editor.dispatchCommand(INSERT_HORIZONTAL_RULE_COMMAND, undefined)
}

export function insertTable(editor: LexicalEditor): void {
  updateSelection(editor, () => undefined)
  editor.dispatchCommand(INSERT_TABLE_COMMAND, {
    columns: '3',
    includeHeaders: { columns: false, rows: true },
    rows: '3',
  })
}

export function insertImage(editor: LexicalEditor, src: string, alt: string): void {
  updateSelection(editor, (selection) => {
    const image = $createImageNode(src, alt)

    if (selection.anchor.getNode().getKey() === 'root') {
      $insertNodeToNearestRoot($createParagraphNode().append(image))
    } else {
      selection.insertNodes([image])
    }
  })
}

export function insertText(editor: LexicalEditor, text: string): void {
  updateSelection(editor, (selection) => {
    selection.insertText(text)
  })
}

/** Sets the color of the text or behind it. An empty color takes it away. */
export function setColor(
  editor: LexicalEditor,
  property: 'background-color' | 'color',
  color: string,
): void {
  updateSelection(editor, (selection) => {
    $patchStyleText(selection, { [property]: color || null })
  })
}

/** Leaves the selected text plain: no marks, colors, or alignment. */
export function clearFormatting(editor: LexicalEditor, current: TRichTextBlock): void {
  setBlock(editor, 'paragraph', current)
  updateSelection(editor, (selection) => {
    // Splitting first keeps the text beside the selection as it is.
    const nodes = selection.isCollapsed() ? [] : selection.extract()

    for (const node of nodes) {
      if ($isTextNode(node)) {
        node.setFormat(0)
        node.setStyle('')
      }
    }

    for (const node of selection.getNodes()) {
      const block = node.getTopLevelElement()

      if ($isElementNode(block)) {
        block.setFormat('')
      }
    }
  })
}
