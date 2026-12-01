import { FORMAT_ELEMENT_COMMAND, FORMAT_TEXT_COMMAND, REDO_COMMAND, UNDO_COMMAND } from 'lexical'
import type { ReactElement } from 'react'

import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Eraser,
  FileText,
  Italic,
  Redo,
  Strikethrough,
  type TIconComponent,
  Underline,
  Undo,
} from '../../../icons/index.js'
import { EmojiPicker } from '../../emoji-picker/index.js'
import { Toolbar } from '../../toolbar/index.js'
import { useRichTextContext } from '../context.js'
import { clearFormatting, insertText } from '../helpers/commands.js'
import { marks } from '../helpers/selection.js'
import type { TRichTextAlign, TRichTextMark } from '../types.js'

import { Control } from './control.js'

const markIcons: { [mark in TRichTextMark]: TIconComponent } = {
  bold: Bold,
  italic: Italic,
  underline: Underline,
  strikethrough: Strikethrough,
  code: Code,
}

const alignments: readonly [TRichTextAlign, TIconComponent][] = [
  ['left', AlignLeft],
  ['center', AlignCenter],
  ['right', AlignRight],
]

function useInactive(): boolean {
  const { editable, source } = useRichTextContext()

  return !editable || source
}

export function History(): ReactElement {
  const { editor, history, labels } = useRichTextContext()
  const inactive = useInactive()

  return (
    <Toolbar.Group>
      <Control
        disabled={inactive || !history.undo}
        label={labels.undo}
        onClick={() => {
          editor.dispatchCommand(UNDO_COMMAND, undefined)
        }}
      >
        <Undo />
      </Control>
      <Control
        disabled={inactive || !history.redo}
        label={labels.redo}
        onClick={() => {
          editor.dispatchCommand(REDO_COMMAND, undefined)
        }}
      >
        <Redo />
      </Control>
    </Toolbar.Group>
  )
}

/** Bold, italic, and the other marks that the format can hold. */
export function Marks(): ReactElement {
  const { editor, format, labels, selection } = useRichTextContext()
  const inactive = useInactive()

  return (
    <Toolbar.Group>
      {marks
        // Markdown has no way to underline.
        .filter((mark) => format !== 'markdown' || mark !== 'underline')
        .map((mark) => {
          const Icon = markIcons[mark]

          return (
            <Control
              key={mark}
              disabled={inactive}
              label={labels.marks[mark]}
              pressed={selection.marks.includes(mark)}
              onClick={() => {
                editor.dispatchCommand(FORMAT_TEXT_COMMAND, mark)
              }}
            >
              <Icon />
            </Control>
          )
        })}
    </Toolbar.Group>
  )
}

/** Alignment of the selected blocks. Markdown cannot hold it, so it is left out there. */
export function Align(): ReactElement | null {
  const { editor, format, labels, selection } = useRichTextContext()
  const inactive = useInactive()

  if (format === 'markdown') {
    return null
  }

  return (
    <Toolbar.Group>
      {alignments.map(([align, Icon]) => (
        <Control
          key={align}
          disabled={inactive}
          label={labels.align[align]}
          pressed={selection.align === align}
          onClick={() => {
            editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, align)
          }}
        >
          <Icon />
        </Control>
      ))}
    </Toolbar.Group>
  )
}

export function Clear(): ReactElement {
  const { editor, labels, selection } = useRichTextContext()
  const inactive = useInactive()

  return (
    <Control
      disabled={inactive}
      label={labels.clear}
      onClick={() => {
        clearFormatting(editor, selection.block)
      }}
    >
      <Eraser />
    </Control>
  )
}

export function Emoji(): ReactElement {
  const { editor, labels } = useRichTextContext()
  const inactive = useInactive()

  return (
    <Toolbar.Button
      aria-label={labels.emoji}
      disabled={inactive}
      render={
        <EmojiPicker
          className="frontier-rich-text-editor__control frontier-rich-text-editor__emoji"
          placeholder={labels.emoji}
          value={null}
          onValueChange={(emoji) => {
            insertText(editor, emoji)
          }}
        />
      }
    />
  )
}

/** Shows the document as text in its format, to read or edit it by hand. */
export function Source(): ReactElement {
  const { editable, labels, source, toggleSource } = useRichTextContext()

  return (
    <Control disabled={!editable} label={labels.source} pressed={source} onClick={toggleSource}>
      <FileText />
    </Control>
  )
}
