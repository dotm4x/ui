import { Illustration, ServerErrorDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <ServerErrorDrawing />
      </Illustration.Media>
      <Illustration.Title>The server failed</Illustration.Title>
      <Illustration.Description>
        The error was reported. Try again in a moment.
      </Illustration.Description>
    </Illustration>
  )
}
