import { CaughtUpDrawing, Illustration } from '@dotm4x/ui'

export default function Default() {
  return (
    <Illustration>
      <Illustration.Media>
        <CaughtUpDrawing />
      </Illustration.Media>
      <Illustration.Title>You are all caught up</Illustration.Title>
      <Illustration.Description>New messages will show up here.</Illustration.Description>
    </Illustration>
  )
}
