import { FileUpload } from '@rayscale/frontier'
import { useState } from 'react'

export default function Demo() {
  const [rejected, setRejected] = useState(0)

  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <FileUpload
        maxFileSize={1_000_000}
        minFileSize={1000}
        name="attachment"
        onFilesRejected={(rejections) => {
          setRejected(rejections.length)
        }}
      >
        <FileUpload.Dropzone>
          <p>Between 1 KB and 1 MB.</p>
          <FileUpload.Trigger>Choose a file</FileUpload.Trigger>
        </FileUpload.Dropzone>
        <FileUpload.List />
        <FileUpload.Rejections />
      </FileUpload>
      <output>Refused: {rejected}</output>
    </div>
  )
}
