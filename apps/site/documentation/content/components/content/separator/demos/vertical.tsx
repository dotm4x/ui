import { Inline, Separator } from '@dotm4x/ui'

export default function Vertical() {
  return (
    <Inline style={{ height: 24 }} gap={3}>
      <span>Documentation</span>
      <Separator orientation="vertical" decorative />
      <span>Guides</span>
      <Separator orientation="vertical" decorative />
      <span>Icons</span>
    </Inline>
  )
}
