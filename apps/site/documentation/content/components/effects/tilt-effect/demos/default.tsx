import { Button, Card, Sparkles, TiltEffect } from '@dotm4x/ui'

export default function Default() {
  return (
    <TiltEffect>
      <Card style={{ inlineSize: '16rem' }}>
        <Sparkles aria-hidden="true" size={28} />
        <strong>Tilt me</strong>
        <span style={{ color: 'var(--m4x-color-text-muted)' }}>
          What is inside floats over the card.
        </span>
        <Button size="small" style={{ alignSelf: 'flex-start' }}>
          Open
        </Button>
      </Card>
    </TiltEffect>
  )
}
