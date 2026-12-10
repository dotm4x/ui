import { Illustration, OfflineDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <OfflineDrawing />
      </Illustration.Media>
      <Illustration.Title>Offline</Illustration.Title>
      <Illustration.Description>
        Changes are kept until the connection returns.
      </Illustration.Description>
    </Illustration>
  )
}
