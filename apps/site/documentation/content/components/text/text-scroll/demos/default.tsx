import { ScrollArea, TextScroll } from '@rayscale/frontier'

export default function Default() {
  return (
    <ScrollArea aria-label="A short manifesto" style={{ height: '18rem', width: '100%' }}>
      <div style={{ padding: '0 1rem', textAlign: 'center' }}>
        <p style={{ height: '16rem', alignContent: 'center', opacity: 0.6 }}>Scroll down</p>
        <p style={{ fontSize: '1.5rem', maxWidth: '30rem', margin: '0 auto' }}>
          <TextScroll>
            Good software stays out of the way. It answers fast, says what it did, and lets people
            undo it. Nothing moves without a reason, and nothing is lost by accident.
          </TextScroll>
        </p>
        <div style={{ height: '16rem' }} />
      </div>
    </ScrollArea>
  )
}
