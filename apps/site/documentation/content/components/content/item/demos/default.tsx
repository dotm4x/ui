import { Avatar, Button, Item } from '@rayscale/frontier'

export default function Default() {
  return (
    <Item.Root variant="outline">
      <Item.Media>
        <Avatar>
          <Avatar.Fallback>AL</Avatar.Fallback>
        </Avatar>
      </Item.Media>
      <Item.Content>
        <Item.Title>Ada Lovelace</Item.Title>
        <Item.Description>ada@example.com</Item.Description>
      </Item.Content>
      <Item.Actions>
        <Button size="small" variant="outline">
          Invite
        </Button>
      </Item.Actions>
    </Item.Root>
  )
}
