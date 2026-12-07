import { Item } from '@rayscale/frontier'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <Item variant="outline">
        <Item.Content>
          <Item.Title>Outline</Item.Title>
          <Item.Description>With a border</Item.Description>
        </Item.Content>
      </Item>
      <Item size="small" variant="muted">
        <Item.Content>
          <Item.Title>Muted and small</Item.Title>
        </Item.Content>
      </Item>
      <Item render={<a href="#settings">Settings</a>} variant="outline">
        <Item.Content>
          <Item.Title>A link row</Item.Title>
        </Item.Content>
      </Item>
    </div>
  )
}
