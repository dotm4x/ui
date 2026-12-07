import { RichTextEditor } from '@rayscale/frontier'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 40rem)' }}>
      <RichTextEditor
        defaultValue="Hi."
        description="Shown on your profile."
        error="Write at least a sentence."
        label="About you"
      />
      <RichTextEditor readOnly defaultValue="This note can only be read." label="Note" />
    </div>
  )
}
