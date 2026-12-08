import {
  $deleteTableColumnAtSelection,
  $deleteTableRowAtSelection,
  $insertTableColumnAtSelection,
  $insertTableRowAtSelection,
} from '@lexical/table'
import type { ReactElement } from 'react'

import { ChevronDown, Plus } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/index.js'
import { Toolbar } from '../../../actions/toolbar/index.js'
import { DropdownMenu } from '../../../overlays/dropdown-menu/index.js'
import { useRichTextContext } from '../context.js'
import { insertRule, insertTable, setBlock } from '../helpers/commands.js'
import type { RichTextBlock } from '../types.js'

export const blocks: readonly RichTextBlock[] = [
  'paragraph',
  'h1',
  'h2',
  'h3',
  'bullet',
  'number',
  'check',
  'quote',
  'code',
]

/** The kind of the selected block, and the others it can become. */
export function BlockType(): ReactElement {
  const { editable, editor, labels, selection, source } = useRichTextContext()

  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>
        <Toolbar.Button
          aria-label={`${labels.blockType}: ${labels.blocks[selection.block]}`}
          disabled={!editable || source}
          render={<Button size="small" variant="ghost" />}
        >
          <span>{labels.blocks[selection.block]}</span>
          <ChevronDown />
        </Toolbar.Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content aria-label={labels.blockType}>
        <DropdownMenu.RadioGroup
          value={selection.block}
          onValueChange={(block) => {
            setBlock(editor, block as RichTextBlock, selection.block)
          }}
        >
          {blocks.map((block) => (
            <DropdownMenu.RadioItem key={block} value={block}>
              {labels.blocks[block]}
            </DropdownMenu.RadioItem>
          ))}
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Content>
    </DropdownMenu>
  )
}

/** Dividers and tables, and the rows and columns of the table the caret is in. */
export function Insert(): ReactElement {
  const { editable, editor, labels, selection, source } = useRichTextContext()

  const tableActions: readonly [string, () => void][] = [
    [labels.insertRow, () => void $insertTableRowAtSelection(true)],
    [labels.insertColumn, () => void $insertTableColumnAtSelection(true)],
    [labels.deleteRow, $deleteTableRowAtSelection],
    [labels.deleteColumn, $deleteTableColumnAtSelection],
  ]

  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>
        <Toolbar.Button
          aria-label={labels.insert}
          className="m4x-rich-text-editor__control"
          disabled={!editable || source}
          render={<Button size="icon-small" variant="ghost" />}
        >
          <Plus />
        </Toolbar.Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content aria-label={labels.insert}>
        <DropdownMenu.Item
          onClick={() => {
            insertRule(editor)
          }}
        >
          {labels.rule}
        </DropdownMenu.Item>
        {selection.inTable ? (
          <>
            <DropdownMenu.Separator />
            {tableActions.map(([label, action]) => (
              <DropdownMenu.Item
                key={label}
                onClick={() => {
                  editor.update(action)
                }}
              >
                {label}
              </DropdownMenu.Item>
            ))}
          </>
        ) : (
          <DropdownMenu.Item
            onClick={() => {
              insertTable(editor)
            }}
          >
            {labels.table}
          </DropdownMenu.Item>
        )}
      </DropdownMenu.Content>
    </DropdownMenu>
  )
}
