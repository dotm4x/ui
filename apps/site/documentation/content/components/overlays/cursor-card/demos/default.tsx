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

export default function Default() {
  return (
    <CursorCard>
      <CursorCard.Zone>
        <div style={zone}>Move the cursor here</div>
      </CursorCard.Zone>
      <CursorCard.Content>
        {({ x, y }) => `x ${String(Math.round(x))}, y ${String(Math.round(y))}`}
      </CursorCard.Content>
    </CursorCard>
  )
}
