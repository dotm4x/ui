import { RichTextEditor, Stack } from '@dotm4x/ui'

export default function Demo() {
  return (
    <Stack style={{ width: 'min(100%, 40rem)' }}>
      <RichTextEditor
        defaultValue="Hi."
        description="Shown on the profile."
        error="Write at least a sentence."
        label="Biography"
      />
      <RichTextEditor readOnly defaultValue="This note can only be read." label="Note" />
    </Stack>
  )
}
