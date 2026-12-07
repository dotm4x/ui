import { CodeExtension } from '@lexical/code-core'
import { HorizontalRuleExtension } from '@lexical/extension'
import { HistoryExtension } from '@lexical/history'
import { LinkExtension } from '@lexical/link'
import { CheckListExtension, ListExtension } from '@lexical/list'
import { LexicalExtensionComposer } from '@lexical/react/LexicalExtensionComposer'
import { RichTextExtension } from '@lexical/rich-text'
import { TableExtension } from '@lexical/table'
import { configExtension, defineExtension } from 'lexical'
import {
  forwardRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
  useId,
  useState,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Field } from '../field/field.js'

import { ImageNode } from './helpers/image-node.js'
import { isSafeLink } from './helpers/safe-url.js'
import { $writeText } from './helpers/value.js'
import { messages } from './messages.js'
import { BubbleMenu } from './parts/bubble-menu.js'
import { Color } from './parts/color.js'
import { Content } from './parts/content.js'
import { Align, Clear, Emoji, History, Marks, Source } from './parts/controls.js'
import { Footer } from './parts/footer.js'
import { Image } from './parts/image.js'
import { Link } from './parts/link.js'
import { BlockType, Insert } from './parts/menus.js'
import { Provider } from './parts/provider.js'
import { SlashMenu } from './parts/slash-menu.js'
import { Toolbar } from './parts/toolbar.js'
import type { RichTextEditorProps } from './types.js'

import '../../internal/styles/floating-surface.css'
import '../../internal/styles/option-list.css'
import './rich-text-editor.css'

// Lexical names these two on the elements; the rest are styled by their tags.
const theme = {
  list: {
    checklist: 'frontier-rich-text-editor__checklist',
    listitemChecked: 'frontier-rich-text-editor__checked',
    listitemUnchecked: 'frontier-rich-text-editor__unchecked',
    nested: { listitem: 'frontier-rich-text-editor__nested' },
  },
  text: {
    strikethrough: 'frontier-rich-text-editor__strikethrough',
    underline: 'frontier-rich-text-editor__underline',
    underlineStrikethrough: 'frontier-rich-text-editor__underline-strikethrough',
  },
}

const Editor = forwardRef<HTMLDivElement, RichTextEditorProps>(function RichTextEditor(
  {
    'aria-label': ariaLabel,
    children,
    className,
    defaultValue,
    description,
    disabled = false,
    error,
    format = 'markdown',
    id,
    invalid = false,
    label,
    labels: labelsProp,
    name,
    onImageUpload,
    onValueChange,
    placeholder = '',
    readOnly = false,
    value,
    ...props
  },
  ref,
) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const labelId = `${fieldId}-label`
  const descriptionId = `${fieldId}-description`
  const errorId = `${fieldId}-error`
  const invalidState = invalid || Boolean(error)
  const editable = !disabled && !readOnly
  const labels = useMessages(messages, labelsProp)
  const [text, setText] = useState(value ?? defaultValue ?? '')
  // The editor is made once. Another format needs another editor, so the key follows it.
  const [extension] = useState(() => {
    const first = value ?? defaultValue ?? ''

    return defineExtension({
      $initialEditorState: (editor) => {
        if (format !== 'json') {
          $writeText(editor, format, first)
        }
      },
      dependencies: [
        RichTextExtension,
        HistoryExtension,
        ListExtension,
        CheckListExtension,
        configExtension(LinkExtension, { validateUrl: isSafeLink }),
        TableExtension,
        CodeExtension,
        HorizontalRuleExtension,
      ],
      editable,
      name: '@rayscale/frontier/RichTextEditor',
      namespace: 'frontier-rich-text-editor',
      nodes: [ImageNode],
      theme,
    })
  })
  const describedBy = [description ? descriptionId : '', error ? errorId : '']
    .filter(Boolean)
    .join(' ')

  return (
    <Field
      data-invalid={invalidState || undefined}
      data-readonly={readOnly ? true : undefined}
      disabled={disabled}
      invalid={invalidState}
    >
      <LexicalExtensionComposer contentEditable={null} extension={extension}>
        {label && (
          <Field.Label id={labelId} nativeLabel={false} render={<div />}>
            {label}
          </Field.Label>
        )}
        <div
          {...props}
          ref={ref}
          className={classNames('frontier-rich-text-editor', className)}
          data-disabled={disabled || undefined}
          data-invalid={invalidState || undefined}
        >
          <Provider
            defaultValue={defaultValue ?? ''}
            editable={editable}
            field={{
              id: fieldId,
              label: label ? undefined : ariaLabel,
              labelledBy: label ? labelId : undefined,
              describedBy: describedBy || undefined,
              invalid: invalidState,
            }}
            format={format}
            labels={labels}
            placeholder={placeholder}
            value={value}
            onImageUpload={onImageUpload}
            onTextChange={setText}
            onValueChange={onValueChange}
          >
            {children ?? (
              <>
                <Toolbar />
                <Content />
                <Footer />
                <BubbleMenu />
                <SlashMenu />
              </>
            )}
          </Provider>
        </div>
      </LexicalExtensionComposer>
      {description && <Field.Description id={descriptionId}>{description}</Field.Description>}
      {error && (
        <Field.Error id={errorId} match aria-live="polite">
          {error}
        </Field.Error>
      )}
      {name !== undefined && <input name={name} type="hidden" value={text} />}
    </Field>
  )
})

export interface RichTextEditorComponent extends ForwardRefExoticComponent<
  RichTextEditorProps & RefAttributes<HTMLDivElement>
> {
  /** The row of controls. Without children, every control the format supports. */
  Toolbar: typeof Toolbar
  /** Where the document is written. */
  Content: typeof Content
  /** Words and characters. */
  Footer: typeof Footer
  /** Marks and the link beside the selected text. */
  BubbleMenu: typeof BubbleMenu
  /** A list of blocks that opens with `/`. */
  SlashMenu: typeof SlashMenu
  /** Undo and redo. */
  History: typeof History
  BlockType: typeof BlockType
  Marks: typeof Marks
  /** Removes marks, colors, and block kinds. */
  Clear: typeof Clear
  Color: typeof Color
  Align: typeof Align
  Link: typeof Link
  Image: typeof Image
  /** Dividers and tables. */
  Insert: typeof Insert
  Emoji: typeof Emoji
  /** Shows the document as its source text. */
  Source: typeof Source
}

/**
 * An editor of formatted text that reads and writes Markdown, HTML, or JSON. It has headings,
 * lists, quotes, code, tables, images, links, a menu beside the selection, a `/` menu, and
 * Markdown shortcuts as people type. It forwards its ref to the outer element. It is built on
 * Lexical.
 */
export const RichTextEditor: RichTextEditorComponent = Object.assign(Editor, {
  Toolbar,
  Content,
  Footer,
  BubbleMenu,
  SlashMenu,
  History,
  BlockType,
  Marks,
  Clear,
  Color,
  Align,
  Link,
  Image,
  Insert,
  Emoji,
  Source,
})
