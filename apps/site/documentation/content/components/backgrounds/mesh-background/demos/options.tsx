import { MeshBackground, Stack } from '@dotm4x/ui'

export default function Options() {
  return (
    <MeshBackground
      colors={['#6366f1', '#14b8a6', '#f59e0b', '#ec4899']}
      style={{
        width: '100%',
        height: '18rem',
        borderRadius: 'var(--m4x-radius-2xl)',
        border: 'var(--m4x-border-width-subtle) solid var(--m4x-color-border)',
      }}
    >
      <Stack style={{ height: '100%' }} gap={0} align="center" justify="center">
        <strong style={{ fontSize: '1.5rem' }}>Content</strong>
      </Stack>
    </MeshBackground>
  )
}
