import { BuildingDrawing, Button, Illustration } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <BuildingDrawing />
      </Illustration.Media>
      <Illustration.Title>Billing is being built</Illustration.Title>
      <Illustration.Description>It arrives in the next release.</Illustration.Description>
      <Illustration.Actions>
        <Button variant="outline">Tell me when</Button>
      </Illustration.Actions>
    </Illustration>
  )
}
