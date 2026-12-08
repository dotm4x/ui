import { Badge, Check } from '@dotm4x/ui'

export default function WithIcon() {
  return (
    <Badge variant="success">
      <Check aria-hidden="true" />
      Verified
    </Badge>
  )
}
