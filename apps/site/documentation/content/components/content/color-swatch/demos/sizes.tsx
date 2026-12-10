import { ColorSwatch, Inline } from '@dotm4x/ui'

export default function Sizes() {
  return (
    <Inline gap={4}>
      <ColorSwatch color="#2563eb" size="small" />
      <ColorSwatch color="#2563eb" size="medium" />
      <ColorSwatch color="#2563eb" size="large" />
    </Inline>
  )
}
