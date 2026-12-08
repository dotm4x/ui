import { ConstellationBackground } from '@rayscale/frontier'

export default function Options() {
  return (
    <ConstellationBackground
      colors={['#38bdf8']}
      count={50}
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
    </ConstellationBackground>
  )
}
