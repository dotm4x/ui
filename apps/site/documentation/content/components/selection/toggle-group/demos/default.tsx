import { ToggleGroup } from '@dotm4x/ui'

export default function Default() {
  return (
    <ToggleGroup type="single" aria-label="Alignment" defaultValue="left">
      <ToggleGroup.Item value="left">Left</ToggleGroup.Item>
      <ToggleGroup.Item value="center">Center</ToggleGroup.Item>
      <ToggleGroup.Item value="right">Right</ToggleGroup.Item>
    </ToggleGroup>
  )
}
