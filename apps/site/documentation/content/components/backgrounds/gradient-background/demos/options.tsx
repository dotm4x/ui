import { GradientBackground } from '@dotm4x/ui'

export default function Options() {
  return (
    <GradientBackground
      colors={['#0ea5e966', '#22c55e66', '#eab30866']}
      speed={2}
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
    </GradientBackground>
  )
}
