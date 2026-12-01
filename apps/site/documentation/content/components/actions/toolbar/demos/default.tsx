import { DropdownMenu, Select, Toggle, ToggleGroup, Toolbar } from '@rayscale/frontier'

export default function Default() {
  return (
    <Toolbar aria-label="Formatting">
      <ToggleGroup aria-label="Style" size="small" type="multiple">
        <ToggleGroup.Item value="bold">Bold</ToggleGroup.Item>
        <ToggleGroup.Item value="italic">Italic</ToggleGroup.Item>
      </ToggleGroup>
      <Toolbar.Separator />
      <Select defaultValue="14">
        <Toolbar.Button render={<Select.Trigger aria-label="Font size" />}>
          <Select.Value />
          <Select.Icon />
        </Toolbar.Button>
        <Select.Content>
          <Select.Item value="12">12</Select.Item>
          <Select.Item value="14">14</Select.Item>
          <Select.Item value="18">18</Select.Item>
        </Select.Content>
      </Select>
      <Toolbar.Button render={<Toggle size="small" variant="outline" />}>Pin</Toolbar.Button>
      <Toolbar.Separator />
      <DropdownMenu>
        <DropdownMenu.Trigger>
          <Toolbar.Button>More</Toolbar.Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Print</DropdownMenu.Item>
          <DropdownMenu.Item>Export</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    </Toolbar>
  )
}
