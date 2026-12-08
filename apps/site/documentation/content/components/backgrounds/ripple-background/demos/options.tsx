import { RippleBackground } from '@rayscale/frontier'

export default function Options() {
  return (
    <RippleBackground
      colors={['#06b6d4']}
      interactive={false}
      style={{
        width: '100%',
        height: '18rem',
        borderRadius: 'var(--frontier-radius-2xl)',
        border: 'var(--frontier-border-width-subtle) solid var(--frontier-color-border)',
      }}
    >
      <div style={{ display: 'grid', placeItems: 'center', height: '100%' }}>
        <strong style={{ fontSize: '1.5rem' }}>Your content</strong>
      </div>
    </RippleBackground>
  )
}
