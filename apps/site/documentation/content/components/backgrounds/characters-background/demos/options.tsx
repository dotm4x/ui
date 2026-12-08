import { CharactersBackground, Happy } from '@rayscale/frontier'

export default function Options() {
  return (
    <CharactersBackground
      expression={Happy}
      speed={0.5}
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
    </CharactersBackground>
  )
}
