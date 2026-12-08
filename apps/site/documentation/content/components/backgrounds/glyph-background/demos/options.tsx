import { GlyphBackground } from '@rayscale/frontier'

export default function Options() {
  return (
    <GlyphBackground
      characters="01"
      colors={['var(--frontier-color-text)', '#22c55e']}
      fontSize={16}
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
    </GlyphBackground>
  )
}
