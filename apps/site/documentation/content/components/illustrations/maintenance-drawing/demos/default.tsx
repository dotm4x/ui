import { Illustration, MaintenanceDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <MaintenanceDrawing />
      </Illustration.Media>
      <Illustration.Title>We are doing some maintenance</Illustration.Title>
      <Illustration.Description>It will be back shortly.</Illustration.Description>
    </Illustration>
  )
}
