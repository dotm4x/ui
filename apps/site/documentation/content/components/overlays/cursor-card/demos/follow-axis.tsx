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

export default function FollowAxis() {
  return (
    <CursorCard followAxis="x">
      <CursorCard.Zone>
        <div style={zone}>Move the cursor along this zone</div>
      </CursorCard.Zone>
      <CursorCard.Content side="top">
        {({ x, width }) => `${String(Math.round((x / width) * 100))}% across`}
      </CursorCard.Content>
    </CursorCard>
  )
}
