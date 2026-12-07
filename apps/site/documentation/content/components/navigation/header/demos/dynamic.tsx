import { Button, Header } from '@rayscale/frontier'

const frame = {
  width: '100%',
  height: '16rem',
  overflowY: 'auto' as const,
  border: 'var(--frontier-border-width) solid var(--frontier-color-border)',
  borderRadius: 'var(--frontier-radius-lg)',
}

export default function Dynamic() {
  return (
    <div style={frame} tabIndex={0} role="region" aria-label="Dynamic header example">
      <Header mode="dynamic">
        <strong>Acme</strong>
        <Button size="small">Sign in</Button>
      </Header>
      <div style={{ padding: 'var(--frontier-spacing-4)' }}>
        <p>Scroll down and it hides. Scroll up and it comes back.</p>
        {Array.from({ length: 24 }, (_, index) => (
          <p key={index}>Content of the page, long enough to scroll.</p>
        ))}
      </div>
    </div>
  )
}
