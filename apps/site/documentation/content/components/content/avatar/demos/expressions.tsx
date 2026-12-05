import { Avatar, Crown, Happy, Love, Mad, Sleepy, Thinking } from '@rayscale/frontier'

// An expression of your own is a function, here built on another one.
const Party = () => ({ ...Happy(), label: 'Celebrating' })

export default function Expressions() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
      {[Happy, Mad, Love, Sleepy, Thinking].map((expression) => (
        <Avatar key={expression.name} size="extra-large">
          <Avatar.Character animated expression={expression} seed="Max" />
        </Avatar>
      ))}
      <Avatar size="extra-large">
        <Avatar.Character animated accessories={[Crown]} expression={Party} seed="Max" />
      </Avatar>
    </div>
  )
}
