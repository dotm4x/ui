import { Avatar, HoverCard, Inline, Link, Stack } from '@dotm4x/ui'

export default function Default() {
  return (
    <HoverCard>
      <HoverCard.Trigger>
        <Link href="#ana">@ana</Link>
      </HoverCard.Trigger>
      <HoverCard.Content>
        <Inline gap={3}>
          <Avatar>
            <Avatar.Fallback>AM</Avatar.Fallback>
          </Avatar>
          <Stack gap={1}>
            <strong>Ana Morales</strong>
            <span style={{ color: 'var(--m4x-color-text-muted)', fontSize: '0.875rem' }}>
              Designs the system and keeps its tokens honest.
            </span>
          </Stack>
        </Inline>
      </HoverCard.Content>
    </HoverCard>
  )
}
