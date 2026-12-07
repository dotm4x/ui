import { Button, Header } from '@rayscale/frontier'

// The preview centers what it holds, so the header needs a frame as wide as the preview.
const frame = {
  width: '100%',
  border: 'var(--frontier-border-width) solid var(--frontier-color-border)',
  borderRadius: 'var(--frontier-radius-lg)',
  overflow: 'hidden',
}

export default function Default() {
  return (
    <div style={frame}>
      <Header>
        <strong>Acme</strong>
        <Button variant="outline">Sign in</Button>
      </Header>
    </div>
  )
}
