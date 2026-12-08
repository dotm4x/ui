import type { HTMLMotionProps } from 'motion/react'
import type { ComponentProps } from 'react'

import type { ButtonProps } from '../../actions/button/button.js'

import type { FileUploadRejection } from './helpers/validation.js'

/** Presentation of the file upload. Behavior is identical across modes. */
export type FileUploadMode = 'dropzone' | 'compact' | 'inline' | 'media'

/** Props for {@link FileUpload.Root}, in addition to native `div` attributes. */
export type FileUploadRootProps = Omit<
  ComponentProps<'div'>,
  'defaultValue' | 'onChange' | 'onDragEnter' | 'onDragLeave' | 'onDragOver' | 'onDrop'
> & {
  /**
   * Presentation mode. Defaults to `dropzone`.
   * @default `'dropzone'`
   */
  mode?: FileUploadMode | undefined
  /** Accepted MIME types, wildcards (`image/*`), and extensions (`.pdf`). */
  accept?: string | undefined
  /**
   * Allows selecting more than one file. Defaults to `false`.
   * @default `false`
   */
  multiple?: boolean | undefined
  /** Maximum number of files when `multiple` is set. */
  maxFiles?: number | undefined
  /** Minimum file size in bytes. */
  minFileSize?: number | undefined
  /** Maximum file size in bytes. */
  maxFileSize?: number | undefined
  /** Selected files for controlled usage. */
  value?: File[] | undefined
  /** Initially selected files for uncontrolled usage. */
  defaultValue?: File[] | undefined
  /** Called with the complete next selection whenever it changes. */
  onValueChange?: ((files: File[]) => void) | undefined
  /** Called with the rejected files and their reasons after a selection attempt. */
  onFilesRejected?: ((rejections: FileUploadRejection[]) => void) | undefined
  /**
   * Prevents selection and removal.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Prevents selection and removal while keeping the files visible.
   * @default `false`
   */
  readOnly?: boolean | undefined
  /**
   * Marks the native input as required.
   * @default `false`
   */
  required?: boolean | undefined
  /**
   * Marks the component as invalid for styling. Pair with an error message.
   * @default `false`
   */
  invalid?: boolean | undefined
  /** Name of the native file input, used in form submission. */
  name?: string | undefined
  /** Id of the native file input. */
  id?: string | undefined
}

/** Props for {@link FileUpload.Dropzone}. */
export type FileUploadDropzoneProps = Omit<ComponentProps<'div'>, 'onClick'>

/** Props for {@link FileUpload.Icon}. */
export type FileUploadIconProps = ComponentProps<'span'>

/** Props for {@link FileUpload.Trigger}, in addition to Button props. */
export type FileUploadTriggerProps = ButtonProps

/** Props for {@link FileUpload.List}, in addition to native `ul` attributes. */
export type FileUploadListProps = ComponentProps<'ul'>

/** Props for {@link FileUpload.Item}. */
export type FileUploadItemProps = HTMLMotionProps<'li'> & {
  /** The selected file this item displays. */
  file: File
}

/** Props for {@link FileUpload.Preview}. */
export type FileUploadPreviewProps = ComponentProps<'span'>

/** Props for {@link FileUpload.Name}. */
export type FileUploadNameProps = ComponentProps<'span'>

/** Props for {@link FileUpload.Size}. */
export type FileUploadSizeProps = ComponentProps<'span'>

/** Props for {@link FileUpload.Remove}, in addition to Button props. */
export type FileUploadRemoveProps = ButtonProps

/** Props for {@link FileUpload.Clear}, in addition to Button props. */
export type FileUploadClearProps = ButtonProps

/** Props for {@link FileUpload.Rejections}, in addition to native `div` attributes. */
export type FileUploadRejectionsProps = ComponentProps<'div'>
