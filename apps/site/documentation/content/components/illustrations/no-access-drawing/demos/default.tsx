import { Illustration, NoAccessDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <NoAccessDrawing />
      </Illustration.Media>
      <Illustration.Title>You do not have access</Illustration.Title>
      <Illustration.Description>
        Ask an owner of the workspace to let you in.
      </Illustration.Description>
    </Illustration>
  )
}
