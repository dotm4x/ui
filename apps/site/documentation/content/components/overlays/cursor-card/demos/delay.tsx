import { CursorCard, Inline } from '@dotm4x/ui'

export default function Delay() {
  return (
    <CursorCard openDelay={500} closeDelay={200}>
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
          Stay here for half a second
        </Inline>
      </CursorCard.Zone>
      <CursorCard.Content>The card opened after a delay.</CursorCard.Content>
    </CursorCard>
  )
}
