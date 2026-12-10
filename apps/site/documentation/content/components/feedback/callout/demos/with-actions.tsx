import { Button, Callout, Info, Paragraph } from '@dotm4x/ui'

export default function WithActions() {
  return (
    <Callout>
      <Callout.Icon>
        <Info />
      </Callout.Icon>
      <Callout.Content>
        <Callout.Title>A new version is available</Callout.Title>
        <Paragraph>Reload to get the latest changes.</Paragraph>
        <Callout.Actions>
          <Button size="small">Reload</Button>
          <Button size="small" variant="ghost">
            Later
          </Button>
        </Callout.Actions>
      </Callout.Content>
    </Callout>
  )
}
