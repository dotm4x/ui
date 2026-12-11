import { Center, Paragraph } from '@dotm4x/ui'

export default function Default() {
  return (
    <Center
      style={{
        blockSize: '10rem',
        border: 'var(--m4x-border-width) dashed var(--m4x-color-border-strong)',
        borderRadius: 'var(--m4x-radius-lg)',
      }}
    >
      <Paragraph tone="muted">Nothing here yet</Paragraph>
    </Center>
  )
}
