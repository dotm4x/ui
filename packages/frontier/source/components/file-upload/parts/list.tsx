import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { ElementType, ReactElement } from 'react'

import {
  FileAudio,
  File as FileIcon,
  FileImage,
  FileText,
  FileVideo,
  Plus,
  X,
} from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { AutoSize } from '../../../internal/primitives/auto-size/auto-size.js'
import { durationBase, easingStandard } from '../../../styles/motion.js'
import { Button } from '../../button/button.js'
import { fileItemContext, useFileItem, useFileUploadContext } from '../context.js'
import { formatFileSize } from '../helpers/validation.js'
import { useObjectUrl } from '../hooks/use-object-url.js'
import { messages } from '../messages.js'
import type {
  FileUploadClearProps,
  FileUploadItemProps,
  FileUploadListProps,
  FileUploadNameProps,
  FileUploadPreviewProps,
  FileUploadRemoveProps,
  FileUploadSizeProps,
} from '../types.js'

export function FileUploadList({
  children,
  className,
  ...props
}: FileUploadListProps): ReactElement {
  const text = useMessages(messages)

  const { select, files, full, multiple, mode, openPicker } = useFileUploadContext()
  const showAddTile = mode === 'media' && select && !(multiple && full)
  let addLabel = text.addFile

  if (multiple) {
    addLabel = text.addFiles
  } else if (files.length > 0) {
    addLabel = text.replaceFile
  }

  return (
    <AutoSize axis="vertical" className="frontier-file-upload__list-container">
      <ul className={classNames('frontier-file-upload__list', className)} {...props}>
        <AnimatePresence initial={false}>{children}</AnimatePresence>
        {showAddTile && (
          <li className="frontier-file-upload__add-item">
            <button
              type="button"
              className="frontier-file-upload__add"
              aria-label={addLabel}
              onClick={openPicker}
            >
              <Plus aria-hidden="true" />
            </button>
          </li>
        )}
      </ul>
    </AutoSize>
  )
}

export function FileUploadItem({
  children,
  className,
  file,
  ...props
}: FileUploadItemProps): ReactElement {
  const reduceMotion = useReducedMotion()

  return (
    <fileItemContext.Provider value={file}>
      <motion.li
        className={classNames('frontier-file-upload__item', className)}
        initial={reduceMotion ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
        transition={
          reduceMotion ? { duration: 0 } : { duration: durationBase, ease: easingStandard }
        }
        {...props}
      >
        {children ?? (
          <>
            <FileUploadPreview />
            <FileUploadName />
            <FileUploadSize />
            <FileUploadRemove />
          </>
        )}
      </motion.li>
    </fileItemContext.Provider>
  )
}

function getFileIcon(file: File): ElementType {
  if (file.type.startsWith('image/')) {
    return FileImage
  }

  if (file.type.startsWith('video/')) {
    return FileVideo
  }

  if (file.type.startsWith('audio/')) {
    return FileAudio
  }

  if (file.type.startsWith('text/') || file.type === 'application/pdf') {
    return FileText
  }

  return FileIcon
}

export function FileUploadPreview({ className, ...props }: FileUploadPreviewProps): ReactElement {
  const file = useFileItem()
  const imageState = file.type.startsWith('image/')
  const imageUrl = useObjectUrl(imageState ? file : null)
  const Icon = getFileIcon(file)

  return (
    <span
      className={classNames('frontier-file-upload__preview', className)}
      {...props}
      aria-hidden="true"
    >
      {imageUrl ? (
        <img className="frontier-file-upload__image" src={imageUrl} alt="" />
      ) : (
        <Icon aria-hidden="true" />
      )}
    </span>
  )
}

export function FileUploadName({
  className,
  children,
  ...props
}: FileUploadNameProps): ReactElement {
  const file = useFileItem()

  return (
    <span
      className={classNames('frontier-file-upload__name', className)}
      title={file.name}
      {...props}
    >
      {children ?? file.name}
    </span>
  )
}

export function FileUploadSize({
  className,
  children,
  ...props
}: FileUploadSizeProps): ReactElement {
  const file = useFileItem()

  return (
    <span className={classNames('frontier-file-upload__size', className)} {...props}>
      {children ?? formatFileSize(file.size)}
    </span>
  )
}

export function FileUploadRemove({
  children,
  className,
  onClick,
  ...props
}: FileUploadRemoveProps): ReactElement {
  const text = useMessages(messages)
  const file = useFileItem()
  const { select, removeFile } = useFileUploadContext()

  return (
    <Button
      data-icon-press={undefined}
      type="button"
      variant="ghost"
      size="icon-small"
      className={classNames('frontier-file-upload__remove', className)}
      aria-label={text.remove(file.name)}
      disabled={!select}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) {
          removeFile(file)
        }
      }}
      {...props}
    >
      {children ?? <X aria-hidden="true" />}
    </Button>
  )
}

export function FileUploadClear({
  children,
  className,
  onClick,
  ...props
}: FileUploadClearProps): ReactElement {
  const text = useMessages(messages)

  const { select, clearFiles, files } = useFileUploadContext()

  return (
    <Button
      type="button"
      variant="ghost"
      size="small"
      className={classNames('frontier-file-upload__clear', className)}
      disabled={!select || files.length === 0}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) {
          clearFiles()
        }
      }}
      {...props}
    >
      {children ?? text.clearAll}
    </Button>
  )
}
