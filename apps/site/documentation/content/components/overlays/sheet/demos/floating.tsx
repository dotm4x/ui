import { Sheet } from '@dotm4x/ui'

export default function Floating() {
  return (
    <Sheet side="right">
      <Sheet.Trigger>Open filters</Sheet.Trigger>
      <Sheet.Content floating>
        <Sheet.Header>
          <Sheet.Title>Filters</Sheet.Title>
          <Sheet.Description>Narrow the list of results.</Sheet.Description>
        </Sheet.Header>
      </Sheet.Content>
    </Sheet>
  )
}
