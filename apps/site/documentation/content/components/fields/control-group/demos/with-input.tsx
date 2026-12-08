import { Button, ControlGroup, Input } from '@dotm4x/ui'

export default function WithInput() {
  return (
    <ControlGroup aria-label="Search">
      <Input aria-label="Search notes" placeholder="Search notes" />
      <Button variant="outline">Search</Button>
    </ControlGroup>
  )
}
