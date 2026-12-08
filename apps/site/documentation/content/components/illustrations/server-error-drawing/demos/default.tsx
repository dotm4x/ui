import { Illustration, ServerErrorDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <ServerErrorDrawing />
      </Illustration.Media>
      <Illustration.Title>Something broke on our side</Illustration.Title>
      <Illustration.Description>
        We were told about it. Try again in a moment.
      </Illustration.Description>
    </Illustration>
  )
}
