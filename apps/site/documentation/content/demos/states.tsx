import { Button, Illustration, UnavailableDrawing } from '@dotm4x/ui'

export default function States() {
  return (
    <Illustration>
      <Illustration.Media>
        <UnavailableDrawing />
      </Illustration.Media>
      <Illustration.Title>We cannot reach the server</Illustration.Title>
      <Illustration.Description>
        Your changes are kept. Try again in a moment.
      </Illustration.Description>
      <Illustration.Actions>
        <Button variant="outline">Try again</Button>
      </Illustration.Actions>
    </Illustration>
  )
}
