import { ConfettiBackground } from '@dotm4x/ui'

export default function Options() {
  return (
    <ConfettiBackground
      colors={['#6366f1', '#a5b4fc', '#e0e7ff']}
      count={120}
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
    </ConfettiBackground>
  )
}
