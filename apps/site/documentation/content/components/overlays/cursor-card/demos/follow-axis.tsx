import { CursorCard, Inline } from '@dotm4x/ui'

export default function FollowAxis() {
  return (
    <CursorCard followAxis="x">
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
          Move the cursor along this zone
        </Inline>
      </CursorCard.Zone>
      <CursorCard.Content side="top">
        {({ x, width }) => `${String(Math.round((x / width) * 100))}% across`}
      </CursorCard.Content>
    </CursorCard>
  )
}
