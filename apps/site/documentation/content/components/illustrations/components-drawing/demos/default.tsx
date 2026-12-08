import { ComponentsDrawing, Illustration } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <ComponentsDrawing />
      </Illustration.Media>
      <Illustration.Title>Components, measured</Illustration.Title>
      <Illustration.Description>Each form shows its size.</Illustration.Description>
    </Illustration>
  )
}
