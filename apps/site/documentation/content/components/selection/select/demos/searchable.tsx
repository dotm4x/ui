import { Select } from '@dotm4x/ui'

const fonts = ['Geist', 'Inter', 'Iowan Old Style', 'JetBrains Mono', 'Manrope', 'Roboto']

export default function Searchable() {
  return (
    <Select defaultValue="Inter">
      <Select.Label>Font</Select.Label>
      <Select.Trigger>
        <Select.Value placeholder="Pick a font" />
        <Select.Icon />
      </Select.Trigger>
      <Select.Content>
        <Select.Search />
        <Select.List>
          {fonts.map((font) => (
            <Select.Item key={font} value={font}>
              {font}
            </Select.Item>
          ))}
        </Select.List>
      </Select.Content>
    </Select>
  )
}
