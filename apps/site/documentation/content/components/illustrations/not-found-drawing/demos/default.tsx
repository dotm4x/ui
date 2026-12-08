import { Illustration, NotFoundDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <NotFoundDrawing />
      </Illustration.Media>
      <Illustration.Title>This record does not exist</Illustration.Title>
      <Illustration.Description>It may have been deleted or moved.</Illustration.Description>
    </Illustration>
  )
}
