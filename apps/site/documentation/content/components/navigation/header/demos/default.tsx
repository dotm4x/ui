import { Button, Header } from '@dotm4x/ui'

// The preview centers what it holds, so the header needs a frame as wide as the preview.
const frame = {
  width: '100%',
  border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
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
