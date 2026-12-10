import { Callout, Check, CircleX, Info, Paragraph, Stack, TriangleAlert } from '@dotm4x/ui'

export default function Tones() {
  return (
    <Stack gap={3}>
      <Callout variant="info">
        <Callout.Icon>
          <Info />
        </Callout.Icon>
        <Callout.Content>
          <Callout.Title>Info</Callout.Title>
          <Paragraph>Something people may want to know.</Paragraph>
        </Callout.Content>
      </Callout>
      <Callout variant="success">
        <Callout.Icon>
          <Check />
        </Callout.Icon>
        <Callout.Content>
          <Callout.Title>Success</Callout.Title>
          <Paragraph>The change was saved.</Paragraph>
        </Callout.Content>
      </Callout>
      <Callout variant="warning">
        <Callout.Icon>
          <TriangleAlert />
        </Callout.Icon>
        <Callout.Content>
          <Callout.Title>Warning</Callout.Title>
          <Paragraph>Check this before continuing.</Paragraph>
        </Callout.Content>
      </Callout>
      <Callout variant="danger">
        <Callout.Icon>
          <CircleX />
        </Callout.Icon>
        <Callout.Content>
          <Callout.Title>Danger</Callout.Title>
          <Paragraph>The change could not be saved.</Paragraph>
        </Callout.Content>
      </Callout>
    </Stack>
  )
}
