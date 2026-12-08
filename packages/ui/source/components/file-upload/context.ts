import { createContext, type RefObject, useContext } from 'react'

import type { FileUploadRejection } from './helpers/validation.js'
import type { FileUploadMode } from './types.js'

export interface FileUploadContextValue {
  mode: FileUploadMode
  multiple: boolean
  select: boolean
  disabled: boolean
  readOnly: boolean
  invalid: boolean
  files: File[]
  rejections: FileUploadRejection[]
  dragging: boolean
  dragRejected: boolean
  full: boolean
  constraintSummary: string
  inputRef: RefObject<HTMLInputElement | null>
  openPicker: () => void
  removeFile: (file: File) => void
  clearFiles: () => void
  accept?: string | undefined
}

export const fileUploadContext = createContext<FileUploadContextValue | null>(null)

export const fileItemContext = createContext<File | null>(null)

export function useFileUploadContext(): FileUploadContextValue {
  const context = useContext(fileUploadContext)
  if (!context) {
    throw new Error('FileUpload parts must be rendered inside FileUpload.Root.')
  }

  return context
}

export function useFileItem(): File {
  const file = useContext(fileItemContext)
  if (!file) {
    throw new Error('FileUpload item parts must be rendered inside FileUpload.Item.')
  }

  return file
}
