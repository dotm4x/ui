import { Item, Select, Stack, Switch } from '@dotm4x/ui'

const limits = ['4 hours', '6 hours', '8 hours']

export default function Settings() {
  return (
    <Stack gap={6} style={{ inlineSize: 'min(100%, 32rem)' }}>
      <Item.Group variant="boxed" title="Screen limits">
        <Item pressable>
          <Item.Content>
            <Item.Title>Screen time limit</Item.Title>
          </Item.Content>
          <Item.Actions>
            <Switch aria-label="Screen time limit" />
          </Item.Actions>
        </Item>
        <Item pressable>
          <Item.Content>
            <Item.Title>Daily limit</Item.Title>
          </Item.Content>
          <Item.Actions>
            <Select defaultValue="8 hours">
              <Select.Trigger aria-label="Daily limit">
                <Select.Value />
                <Select.Icon />
              </Select.Trigger>
              <Select.Content>
                <Select.List>
                  {limits.map((limit) => (
                    <Select.Item key={limit} value={limit}>
                      {limit}
                    </Select.Item>
                  ))}
                </Select.List>
              </Select.Content>
            </Select>
          </Item.Actions>
        </Item>
        <Item pressable>
          <Item.Content>
            <Item.Title>Grayscale</Item.Title>
            <Item.Description>Black and white screen for screen limits</Item.Description>
          </Item.Content>
          <Item.Actions>
            <Switch aria-label="Grayscale" defaultChecked disabled />
          </Item.Actions>
        </Item>
      </Item.Group>
      <Item.Group variant="boxed" title="About">
        <Item render={<a href="#version" />}>
          <Item.Content>
            <Item.Title>Version</Item.Title>
          </Item.Content>
          <Item.Actions>
            <Item.Value>1.2.0</Item.Value>
            <Item.Indicator />
          </Item.Actions>
        </Item>
        <Item render={<a href="#website" />}>
          <Item.Content>
            <Item.Title>Website</Item.Title>
          </Item.Content>
          <Item.Actions>
            <Item.Indicator type="external" />
          </Item.Actions>
        </Item>
      </Item.Group>
    </Stack>
  )
}
