import { Avatar } from '@rayscale/frontier'

const people = ['Ada', 'Grace', 'Alan', 'Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken']

export default function Characters() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
      {people.map((name) => (
        <Avatar key={name} aria-label={name} role="img" size="extra-large">
          <Avatar.Character animated="hover" seed={name} />
        </Avatar>
      ))}
    </div>
  )
}
