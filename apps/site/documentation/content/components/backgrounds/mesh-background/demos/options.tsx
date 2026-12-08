import { MeshBackground } from '@rayscale/frontier'

export default function Options() {
  return (
    <MeshBackground
      colors={['#6366f1', '#14b8a6', '#f59e0b', '#ec4899']}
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
    </MeshBackground>
  )
}
