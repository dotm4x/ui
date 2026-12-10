import { CursorCard, Inline } from '@dotm4x/ui'

export default function Default() {
  return (
    <CursorCard>
      <CursorCard.Zone>
        <Inline
          style={{
            height: '10rem',
            border: 'var(--m4x-border-width) dashed var(--m4x-color-border-strong)',
            borderRadius: 'var(--m4x-radius-lg)',
            color: 'var(--m4x-color-text-muted)',
          }}
          gap={0}
          justify="center"
        >
          Move the cursor here
        </Inline>
      </CursorCard.Zone>
      <CursorCard.Content>
        {({ x, y }) => `x ${String(Math.round(x))}, y ${String(Math.round(y))}`}
      </CursorCard.Content>
    </CursorCard>
  )
}
