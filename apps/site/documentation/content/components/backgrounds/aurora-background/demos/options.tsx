import { AuroraBackground } from '@dotm4x/ui'

export default function Options() {
  return (
    <AuroraBackground
      colors={['#22d3ee', '#818cf8', '#f472b6']}
      style={{
        width: '100%',
        height: '18rem',
        borderRadius: 'var(--m4x-radius-2xl)',
        border: 'var(--m4x-border-width-subtle) solid var(--m4x-color-border)',
      }}
    >
      <div style={{ display: 'grid', placeItems: 'center', height: '100%' }}>
        <strong style={{ fontSize: '1.5rem' }}>Your content</strong>
      </div>
    </AuroraBackground>
  )
}
