import { Inline, ScrollArea } from '@dotm4x/ui'

export default function Horizontal() {
  return (
    <ScrollArea aria-label="Tags" orientation="horizontal" scrollbar="auto" style={{ width: 320 }}>
      <Inline style={{ paddingBottom: 12, whiteSpace: 'nowrap' }} gap={4}>
        {Array.from({ length: 14 }, (_, index) => (
          <span key={index}>Tag {index + 1}</span>
        ))}
      </Inline>
    </ScrollArea>
  )
}
