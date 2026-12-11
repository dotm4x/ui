import { Item, ScrollArea, Sticky, Text } from '@dotm4x/ui'

export default function Default() {
  return (
    <ScrollArea aria-label="Messages" style={{ blockSize: '12rem', inlineSize: '100%' }}>
      <Sticky style={{ background: 'var(--m4x-color-surface)', padding: 'var(--m4x-spacing-2)' }}>
        <Text weight="semibold">Inbox</Text>
      </Sticky>
      {Array.from({ length: 12 }, (_, index) => (
        <Item key={index}>Message {index + 1}</Item>
      ))}
    </ScrollArea>
  )
}
