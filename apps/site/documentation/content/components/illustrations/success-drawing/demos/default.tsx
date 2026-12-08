import { Illustration, SuccessDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <SuccessDrawing />
      </Illustration.Media>
      <Illustration.Title>Your request was sent</Illustration.Title>
      <Illustration.Description>We will write to you when it is ready.</Illustration.Description>
    </Illustration>
  )
}
