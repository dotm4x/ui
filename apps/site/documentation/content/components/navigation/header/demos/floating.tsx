import { Button, Header, Paragraph } from '@dotm4x/ui'

const frame = {
  width: '100%',
  height: '16rem',
  overflowY: 'auto' as const,
  border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
}

export default function Floating() {
  return (
    <div style={frame} tabIndex={0} role="region" aria-label="Floating header example">
      <Header mode="floating" surface="glass">
        <strong>Acme</strong>
        <Button size="small">Sign in</Button>
      </Header>
      <div style={{ padding: 'var(--m4x-spacing-4)' }}>
        <Paragraph>It floats above the content as a pill.</Paragraph>
        {Array.from({ length: 24 }, (_, index) => (
          <Paragraph key={index}>Content of the page, long enough to scroll.</Paragraph>
        ))}
      </div>
    </div>
  )
}
