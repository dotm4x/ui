import { ExpiredDrawing, Illustration } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <ExpiredDrawing />
      </Illustration.Media>
      <Illustration.Title>Session expired</Illustration.Title>
      <Illustration.Description>Sign in again to continue.</Illustration.Description>
    </Illustration>
  )
}
