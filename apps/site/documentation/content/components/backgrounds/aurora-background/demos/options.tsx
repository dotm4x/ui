import { AuroraBackground } from '@rayscale/frontier'

export default function Options() {
  return (
    <AuroraBackground
      colors={['#22d3ee', '#818cf8', '#f472b6']}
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
    </AuroraBackground>
  )
}
