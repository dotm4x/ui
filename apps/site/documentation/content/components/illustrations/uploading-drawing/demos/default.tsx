import { Illustration, UploadingDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <UploadingDrawing />
      </Illustration.Media>
      <Illustration.Title>Uploading your files</Illustration.Title>
      <Illustration.Description>Keep this page open.</Illustration.Description>
    </Illustration>
  )
}
