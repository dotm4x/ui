import { Button, Tooltip, TooltipGroup } from '@rayscale/frontier'

export default function Group() {
  return (
    <TooltipGroup>
      <div style={{ display: 'flex', gap: 8 }}>
        <Tooltip content="Bold">
          <Button variant="outline">B</Button>
        </Tooltip>
        <Tooltip content="Italic, for titles of works">
          <Button variant="outline">I</Button>
        </Tooltip>
        <Tooltip content="Underline">
          <Button variant="outline">U</Button>
        </Tooltip>
      </div>
    </TooltipGroup>
  )
}
