import { ColorSwatch } from '@dotm4x/ui'

export default function Sizes() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <ColorSwatch color="#2563eb" size="small" />
      <ColorSwatch color="#2563eb" size="medium" />
      <ColorSwatch color="#2563eb" size="large" />
    </div>
  )
}
