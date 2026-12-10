import { Illustration, UnavailableDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <UnavailableDrawing />
      </Illustration.Media>
      <Illustration.Title>The server cannot be reached</Illustration.Title>
      <Illustration.Description>Changes are kept. Try again in a moment.</Illustration.Description>
    </Illustration>
  )
}
