import { FileUpload, Paragraph, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Demo() {
  const [rejected, setRejected] = useState(0)

  return (
    <Stack style={{ width: 'min(100%, 22rem)' }}>
      <FileUpload
        maxFileSize={1_000_000}
        minFileSize={1000}
        name="attachment"
        onFilesRejected={(rejections) => {
          setRejected(rejections.length)
        }}
      >
        <FileUpload.Dropzone>
          <Paragraph>Between 1 KB and 1 MB.</Paragraph>
          <FileUpload.Trigger>Choose a file</FileUpload.Trigger>
        </FileUpload.Dropzone>
        <FileUpload.List />
        <FileUpload.Rejections />
      </FileUpload>
      <output>Refused: {rejected}</output>
    </Stack>
  )
}
