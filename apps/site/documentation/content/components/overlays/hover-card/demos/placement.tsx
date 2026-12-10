import { Button, HoverCard, Inline } from '@dotm4x/ui'

const sides = ['top', 'right', 'bottom', 'left'] as const

export default function Placement() {
  return (
    <Inline gap={3}>
      {sides.map((side) => (
        <HoverCard key={side}>
          <HoverCard.Trigger>
            <Button variant="outline">{side}</Button>
          </HoverCard.Trigger>
          <HoverCard.Content side={side}>
            This card opens on the {side} side of its trigger.
          </HoverCard.Content>
        </HoverCard>
      ))}
    </Inline>
  )
}
