import { AspectRatio, Center, Inline, Text } from '@dotm4x/ui'

const fill = { background: 'var(--m4x-color-surface-sunken)', inlineSize: '12rem' }

export default function Default() {
  return (
    <Inline gap={4} align="start">
      <AspectRatio ratio={16 / 9} style={fill}>
        <Center style={{ blockSize: '100%' }}>
          <Text tone="muted">16 / 9</Text>
        </Center>
      </AspectRatio>
      <AspectRatio style={{ ...fill, inlineSize: '6rem' }}>
        <Center style={{ blockSize: '100%' }}>
          <Text tone="muted">1</Text>
        </Center>
      </AspectRatio>
    </Inline>
  )
}
