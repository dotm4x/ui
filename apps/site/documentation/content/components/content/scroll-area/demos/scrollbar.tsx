import { Paragraph, ScrollArea } from '@dotm4x/ui'

export default function Scrollbar() {
  return (
    <ScrollArea aria-label="Release notes" scrollbar="auto" style={{ height: 160, width: 320 }}>
      {Array.from({ length: 16 }, (_, index) => (
        <Paragraph key={index}>Release note {index + 1}</Paragraph>
      ))}
    </ScrollArea>
  )
}
