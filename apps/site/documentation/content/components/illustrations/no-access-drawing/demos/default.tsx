import { Illustration, NoAccessDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <NoAccessDrawing />
      </Illustration.Media>
      <Illustration.Title>No access</Illustration.Title>
      <Illustration.Description>Ask a workspace owner for access.</Illustration.Description>
    </Illustration>
  )
}
