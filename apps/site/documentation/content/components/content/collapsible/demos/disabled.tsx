import { Collapsible } from '@dotm4x/ui'

export default function Disabled() {
  return (
    <Collapsible disabled>
      <Collapsible.Trigger>Shipping details</Collapsible.Trigger>
      <Collapsible.Content>Orders ship within two business days.</Collapsible.Content>
    </Collapsible>
  )
}
