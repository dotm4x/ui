import { Illustration, OfflineDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <OfflineDrawing />
      </Illustration.Media>
      <Illustration.Title>You are offline</Illustration.Title>
      <Illustration.Description>Your changes are kept until you are back.</Illustration.Description>
    </Illustration>
  )
}
