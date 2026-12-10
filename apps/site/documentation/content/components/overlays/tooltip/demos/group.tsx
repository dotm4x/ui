import { Button, Inline, Tooltip, TooltipGroup } from '@dotm4x/ui'

export default function Group() {
  return (
    <TooltipGroup>
      <Inline>
        <Tooltip content="Bold">
          <Button variant="outline">B</Button>
        </Tooltip>
        <Tooltip content="Italic, for titles of works">
          <Button variant="outline">I</Button>
        </Tooltip>
        <Tooltip content="Underline">
          <Button variant="outline">U</Button>
        </Tooltip>
      </Inline>
    </TooltipGroup>
  )
}
