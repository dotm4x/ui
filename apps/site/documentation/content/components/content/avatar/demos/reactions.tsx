import { Avatar, Inline, Surprised } from '@dotm4x/ui'

// A button with no surface of its own: the character is all that shows.
const bare = { padding: 0, border: 0, background: 'none', cursor: 'pointer', borderRadius: '50%' }

export default function Reactions() {
  return (
    <Inline gap={6}>
      {['Ada', 'Grace', 'Alan'].map((name) => (
        <button key={name} aria-label={name} style={bare} type="button">
          <Avatar size="extra-large">
            <Avatar.Character lookAt="pointer" on={{ press: Surprised }} seed={name} />
          </Avatar>
        </button>
      ))}
    </Inline>
  )
}
