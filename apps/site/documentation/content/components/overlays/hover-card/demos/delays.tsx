import { Button, HoverCard } from '@dotm4x/ui'

export default function Delays() {
  return (
    <HoverCard openDelay={0} closeDelay={1000}>
      <HoverCard.Trigger>
        <Button variant="outline">Hover me</Button>
      </HoverCard.Trigger>
      <HoverCard.Content>The card waits a second before it closes.</HoverCard.Content>
    </HoverCard>
  )
}
