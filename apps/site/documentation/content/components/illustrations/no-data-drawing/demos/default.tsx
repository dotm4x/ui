import { Illustration, NoDataDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <NoDataDrawing />
      </Illustration.Media>
      <Illustration.Title>No projects yet</Illustration.Title>
      <Illustration.Description>They show up here once one is created.</Illustration.Description>
    </Illustration>
  )
}
