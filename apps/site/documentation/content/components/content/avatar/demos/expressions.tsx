import { Avatar, Crown, Happy, Inline, Love, Mad, Sleepy, Thinking } from '@dotm4x/ui'

// An expression of your own is a function, here built on another one.
const Party = () => ({ ...Happy(), label: 'Celebrating' })

export default function Expressions() {
  return (
    <Inline gap={6}>
      {[Happy, Mad, Love, Sleepy, Thinking].map((expression) => (
        <Avatar key={expression.name} size="extra-large">
          <Avatar.Character animated expression={expression} seed="Max" />
        </Avatar>
      ))}
      <Avatar size="extra-large">
        <Avatar.Character animated accessories={[Crown]} expression={Party} seed="Max" />
      </Avatar>
    </Inline>
  )
}
