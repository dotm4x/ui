import { Button, Inline } from '@dotm4x/ui'

export default function Default() {
  return (
    <Inline justify="center">
      <Button size="small">Save</Button>
      <Button size="small" variant="outline">
        Cancel
      </Button>
    </Inline>
  )
}
