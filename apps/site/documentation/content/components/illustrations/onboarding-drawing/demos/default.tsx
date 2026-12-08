import { Illustration, OnboardingDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <OnboardingDrawing />
      </Illustration.Media>
      <Illustration.Title>Let us show you around</Illustration.Title>
      <Illustration.Description>Four short steps and you are set.</Illustration.Description>
    </Illustration>
  )
}
