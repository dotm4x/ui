import { type ReactElement, useState } from 'react'

import { Picture } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/index.js'
import { Toolbar } from '../../../actions/toolbar/index.js'
import { Spinner } from '../../../feedback/spinner/index.js'
import { Inline } from '../../../layout/inline/index.js'
import { Popover } from '../../../overlays/popover/index.js'
import { FileUpload } from '../../file-upload/index.js'
import { Input } from '../../input/index.js'
import { useRichTextContext } from '../context.js'
import { insertImage } from '../helpers/commands.js'
import { isSafeImage } from '../helpers/safe-url.js'

function ImageForm({ onDone }: { onDone: () => void }): ReactElement {
  const { editor, labels, onImageUpload } = useRichTextContext()
  const [src, setSrc] = useState('')
  const [alt, setAlt] = useState('')
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)

  const add = (address: string, description: string) => {
    if (!address || !isSafeImage(address)) {
      setError(labels.unsafeUrl)
      return
    }

    insertImage(editor, address, description)
    onDone()
  }

  const upload = async (file: File) => {
    if (!onImageUpload) {
      return
    }

    setUploading(true)
    setError('')

    try {
      // The name of the file stands in for a description nobody wrote.
      add(await onImageUpload(file), alt || file.name.replace(/\.[^.]+$/, ''))
    } catch {
      setError(labels.uploadFailed)
    } finally {
      setUploading(false)
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        event.stopPropagation()
        add(src.trim(), alt.trim())
      }}
    >
      <Input
        label={labels.imageDescription}
        value={alt}
        onChange={(event) => {
          setAlt(event.target.value)
        }}
      />
      {onImageUpload &&
        (uploading ? (
          <Spinner label={labels.uploading} />
        ) : (
          <FileUpload
            accept="image/*"
            value={[]}
            onValueChange={([file]) => {
              if (file) {
                upload(file).catch(() => undefined)
              }
            }}
          >
            <FileUpload.Dropzone>
              <FileUpload.Icon />
              <FileUpload.Title>{labels.uploadImage}</FileUpload.Title>
              <FileUpload.Trigger />
            </FileUpload.Dropzone>
          </FileUpload>
        ))}
      <Input
        error={error || undefined}
        inputMode="url"
        label={labels.imageUrl}
        value={src}
        onChange={(event) => {
          setSrc(event.target.value)
          setError('')
        }}
      />
      <Inline wrap={false} align="stretch" justify="end">
        <Button disabled={uploading} size="small" type="submit">
          {labels.apply}
        </Button>
      </Inline>
    </form>
  )
}

export function Image(): ReactElement {
  const { editable, labels, source } = useRichTextContext()
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Popover.Trigger>
        <Toolbar.Button
          aria-label={labels.image}
          className="m4x-rich-text-editor__control"
          disabled={!editable || source}
          render={<Button size="icon-small" variant="ghost" />}
        >
          <Picture />
        </Toolbar.Button>
      </Popover.Trigger>
      <Popover.Content align="start" aria-label={labels.image}>
        <ImageForm
          onDone={() => {
            setOpen(false)
          }}
        />
      </Popover.Content>
    </Popover>
  )
}
