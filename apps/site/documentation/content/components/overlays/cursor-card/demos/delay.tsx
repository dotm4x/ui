import { CursorCard } from '@dotm4x/ui'

const zone = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '10rem',
  border: 'var(--m4x-border-width) dashed var(--m4x-color-border-strong)',
  borderRadius: 'var(--m4x-radius-lg)',
  color: 'var(--m4x-color-text-muted)',
}

export default function Delay() {
  return (
    <CursorCard openDelay={500} closeDelay={200}>
      <CursorCard.Zone>
        <div style={zone}>Stay here for half a second</div>
      </CursorCard.Zone>
      <CursorCard.Content>The card opened after a delay.</CursorCard.Content>
    </CursorCard>
  )
}
