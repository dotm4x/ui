import { Select } from '@dotm4x/ui'

export default function Icons() {
  return (
    <Select defaultValue="apple">
      <Select.Label>Fruit</Select.Label>
      <Select.Trigger>
        <Select.Value placeholder="Pick a fruit" />
        <Select.Icon />
      </Select.Trigger>
      <Select.Content>
        <Select.List>
          <Select.Item value="apple">
            <Select.Media aria-hidden="true">🍎</Select.Media>
            Apple
          </Select.Item>
          <Select.Item value="banana">
            <Select.Media aria-hidden="true">🍌</Select.Media>
            Banana
          </Select.Item>
          <Select.Item value="cherry">
            <Select.Media aria-hidden="true">🍒</Select.Media>
            Cherry
          </Select.Item>
        </Select.List>
      </Select.Content>
    </Select>
  )
}
