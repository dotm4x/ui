import { Button, Tooltip } from '@dotm4x/ui'

export default function Disabled() {
  return (
    <Tooltip content="This tooltip never shows" disabled>
      <Button variant="outline">No tooltip</Button>
    </Tooltip>
  )
}
