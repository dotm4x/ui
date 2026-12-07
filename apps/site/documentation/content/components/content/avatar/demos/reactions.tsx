import { Avatar, Surprised } from '@rayscale/frontier'

// A button with no surface of its own: the character is all that shows.
const bare = { padding: 0, border: 0, background: 'none', cursor: 'pointer', borderRadius: '50%' }

export default function Reactions() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem' }}>
      {['Ada', 'Grace', 'Alan'].map((name) => (
        <button key={name} aria-label={name} style={bare} type="button">
          <Avatar size="extra-large">
            <Avatar.Character lookAt="pointer" on={{ press: Surprised }} seed={name} />
          </Avatar>
        </button>
      ))}
    </div>
  )
}
