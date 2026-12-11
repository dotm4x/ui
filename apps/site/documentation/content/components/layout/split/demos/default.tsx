import { Card, Item, Split } from '@dotm4x/ui'

export default function Default() {
  return (
    <Split sideWidth="12rem" style={{ inlineSize: '100%' }}>
      <Item.Group variant="boxed">
        <Item>Profile</Item>
        <Item>Account</Item>
        <Item>Billing</Item>
      </Item.Group>
      <Card>
        <Card.Header>
          <Card.Title>Profile</Card.Title>
          <Card.Description>How others see you.</Card.Description>
        </Card.Header>
      </Card>
    </Split>
  )
}
