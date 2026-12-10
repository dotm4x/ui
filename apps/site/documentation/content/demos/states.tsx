import { Button, Illustration, UnavailableDrawing } from '@dotm4x/ui'

export default function States() {
  return (
    <Illustration>
      <Illustration.Media>
        <UnavailableDrawing />
      </Illustration.Media>
      <Illustration.Title>The server cannot be reached</Illustration.Title>
      <Illustration.Description>Changes are kept. Try again in a moment.</Illustration.Description>
      <Illustration.Actions>
        <Button variant="outline">Try again</Button>
      </Illustration.Actions>
    </Illustration>
  )
}
