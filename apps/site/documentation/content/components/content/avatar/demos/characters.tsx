import { Avatar, Inline } from '@dotm4x/ui'

const people = ['Ada', 'Grace', 'Alan', 'Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken']

export default function Characters() {
  return (
    <Inline gap={6}>
      {people.map((name) => (
        <Avatar key={name} aria-label={name} role="img" size="extra-large">
          <Avatar.Character animated="hover" seed={name} />
        </Avatar>
      ))}
    </Inline>
  )
}
