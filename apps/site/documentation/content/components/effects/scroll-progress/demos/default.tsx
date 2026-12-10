import { Paragraph, ScrollArea, ScrollProgress } from '@dotm4x/ui'

export default function Default() {
  return (
    <ScrollArea aria-label="Release notes" style={{ height: '14rem', width: '20rem' }}>
      <ScrollProgress />
      {Array.from({ length: 14 }, (_, index) => (
        <Paragraph key={index}>Release note {index + 1}</Paragraph>
      ))}
    </ScrollArea>
  )
}
