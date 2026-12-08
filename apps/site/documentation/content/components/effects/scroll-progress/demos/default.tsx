import { ScrollArea, ScrollProgress } from '@rayscale/frontier'

export default function Default() {
  return (
    <ScrollArea aria-label="Release notes" style={{ height: '14rem', width: '20rem' }}>
      <ScrollProgress />
      {Array.from({ length: 14 }, (_, index) => (
        <p key={index}>Release note {index + 1}</p>
      ))}
    </ScrollArea>
  )
}
