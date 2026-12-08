import { Illustration, NoDataDrawing } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <NoDataDrawing />
      </Illustration.Media>
      <Illustration.Title>No projects yet</Illustration.Title>
      <Illustration.Description>
        They will show up here once you create one.
      </Illustration.Description>
    </Illustration>
  )
}
