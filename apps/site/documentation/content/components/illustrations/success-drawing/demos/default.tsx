import { Illustration, SuccessDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <SuccessDrawing />
      </Illustration.Media>
      <Illustration.Title>Request sent</Illustration.Title>
      <Illustration.Description>An email arrives when it is ready.</Illustration.Description>
    </Illustration>
  )
}
