import { Callout, Info, Paragraph } from '@dotm4x/ui'

export default function Default() {
  return (
    <Callout>
      <Callout.Icon>
        <Info />
      </Callout.Icon>
      <Callout.Content>
        <Callout.Title>Workspace settings changed</Callout.Title>
        <Paragraph>Changes apply to every project in this workspace.</Paragraph>
      </Callout.Content>
    </Callout>
  )
}
