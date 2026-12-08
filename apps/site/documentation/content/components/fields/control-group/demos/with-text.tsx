import { ControlGroup, Input } from '@dotm4x/ui'

export default function WithText() {
  return (
    <ControlGroup aria-label="Website address">
      <ControlGroup.Text>https://</ControlGroup.Text>
      <Input aria-label="Address" placeholder="example.com" />
    </ControlGroup>
  )
}
