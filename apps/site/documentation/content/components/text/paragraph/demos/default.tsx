import { Paragraph, Stack } from '@dotm4x/ui'

export default function Default() {
  return (
    <Stack gap={3}>
      <Paragraph>
        A paragraph has the line height that reads well over several lines, and no margin of its
        own: the space around it comes from the layout it sits in.
      </Paragraph>
      <Paragraph tone="muted" size="small">
        A muted, smaller note goes under it.
      </Paragraph>
    </Stack>
  )
}
