import { ExpiredDrawing, Illustration } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <ExpiredDrawing />
      </Illustration.Media>
      <Illustration.Title>Your session expired</Illustration.Title>
      <Illustration.Description>Sign in again to continue.</Illustration.Description>
    </Illustration>
  )
}
