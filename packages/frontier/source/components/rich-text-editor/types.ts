import type { HTMLAttributes, ReactNode } from 'react'

/** How the editor reads and reports its document. */
export type RichTextFormat = 'html' | 'json' | 'markdown'

/** The kind of a block of text. */
export type RichTextBlock =
  'bullet' | 'check' | 'code' | 'h1' | 'h2' | 'h3' | 'number' | 'paragraph' | 'quote'

export type RichTextMark = 'bold' | 'code' | 'italic' | 'strikethrough' | 'underline'

export type RichTextAlign = 'center' | 'left' | 'right'

/** Every text the editor shows, so that it can be translated. */
export interface RichTextEditorLabels {
  align: { [align in RichTextAlign]: string }
  apply: string
  blocks: { [block in RichTextBlock]: string }
  blockType: string
  characters: (count: number) => string
  clear: string
  color: string
  deleteColumn: string
  deleteRow: string
  emoji: string
  highlight: string
  image: string
  imageDescription: string
  imageUrl: string
  insert: string
  insertColumn: string
  insertRow: string
  link: string
  linkUrl: string
  marks: { [mark in RichTextMark]: string }
  noCommands: string
  redo: string
  removeColor: string
  removeLink: string
  rule: string
  selection: string
  slashMenu: string
  source: string
  table: string
  toolbar: string
  undo: string
  unsafeUrl: string
  uploadFailed: string
  uploadImage: string
  uploading: string
  words: (count: number) => string
}

export type RichTextEditorProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange'
> & {
  /**
   * The format of `value`, `defaultValue`, and `onValueChange`. Defaults to `markdown`.
   * @default `'markdown'`
   */
  format?: RichTextFormat | undefined
  /** The document, for controlled usage. */
  value?: string | undefined
  /** The first document, for uncontrolled usage. */
  defaultValue?: string | undefined
  /** Called with the document in the chosen format after each change. */
  onValueChange?: ((value: string) => void) | undefined
  /** Text shown while the document is empty. */
  placeholder?: string | undefined
  /**
   * Visible name of the field.
   */
  label?: ReactNode | undefined
  /**
   * Help shown with the field.
   */
  description?: ReactNode | undefined
  /** Error message; also marks the editor as invalid. */
  error?: ReactNode | undefined
  /**
   * Marks the value as wrong.
   * @default `false`
   */
  invalid?: boolean | undefined
  /**
   * Keeps it from being used.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Shows the value without letting it change.
   * @default `false`
   */
  readOnly?: boolean | undefined
  /** Field name used when the document is submitted with a form. */
  name?: string | undefined
  /**
   * Stores an image file and resolves with its address. With it, the image control accepts files;
   * without it, only addresses.
   */
  onImageUpload?: ((file: File) => Promise<string>) | undefined
  /**
   * Words of the controls, to translate them.
   */
  labels?: Partial<RichTextEditorLabels> | undefined
  /** The parts of the editor. The toolbar, content, footer, and menus by default. */
  children?: ReactNode | undefined
}

/** Props of the parts that take only a class name. */
export interface RichTextPartProps {
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export type RichTextToolbarProps = RichTextPartProps & {
  /** The controls, in order. Every control the format supports by default. */
  children?: ReactNode | undefined
}
