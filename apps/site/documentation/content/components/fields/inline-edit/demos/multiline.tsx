import { InlineEdit, Stack } from '@dotm4x/ui'

export default function Demo() {
  return (
    <Stack style={{ width: 'min(100%, 22rem)' }}>
      <InlineEdit multiline label="Summary" placeholder="Add a summary" />
      <InlineEdit readOnly defaultValue="Read only" label="Plan" />
      <InlineEdit disabled defaultValue="Disabled" label="Region" />
    </Stack>
  )
}
