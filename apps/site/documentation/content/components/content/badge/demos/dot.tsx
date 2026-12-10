import { Badge, Inline } from '@dotm4x/ui'

export default function Dot() {
  return (
    <Inline gap={4}>
      <Badge dot aria-label="Online" variant="success" />
      <Badge dot aria-label="Away" variant="warning" />
      <Badge dot aria-label="Busy" variant="danger" />
      <Badge dot aria-label="New" />
      <Badge size="small">12</Badge>
    </Inline>
  )
}
