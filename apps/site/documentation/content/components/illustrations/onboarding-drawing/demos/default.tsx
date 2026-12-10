import { Illustration, OnboardingDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <OnboardingDrawing />
      </Illustration.Media>
      <Illustration.Title>A short tour</Illustration.Title>
      <Illustration.Description>Four short steps to get set.</Illustration.Description>
    </Illustration>
  )
}
