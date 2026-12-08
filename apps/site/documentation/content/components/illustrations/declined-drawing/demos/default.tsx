import { DeclinedDrawing, Illustration } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <DeclinedDrawing />
      </Illustration.Media>
      <Illustration.Title>The payment was declined</Illustration.Title>
      <Illustration.Description>Nothing was charged. Try another card.</Illustration.Description>
    </Illustration>
  )
}
