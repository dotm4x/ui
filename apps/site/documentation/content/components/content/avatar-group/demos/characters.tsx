import { Avatar, AvatarGroup, Tooltip, TooltipGroup } from '@rayscale/frontier'

const people = ['Ada', 'Grace', 'Alan', 'Linus', 'Margaret']

export default function Characters() {
  return (
    <TooltipGroup>
      <AvatarGroup size="extra-large">
        {people.map((name) => (
          <Tooltip key={name} content={name}>
            <Avatar aria-label={name} role="img" tabIndex={0}>
              <Avatar.Character animated="hover" seed={name} />
            </Avatar>
          </Tooltip>
        ))}
      </AvatarGroup>
    </TooltipGroup>
  )
}
