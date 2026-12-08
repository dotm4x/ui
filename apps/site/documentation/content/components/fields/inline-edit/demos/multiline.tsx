import { InlineEdit } from '@dotm4x/ui'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-4)', width: 'min(100%, 22rem)' }}>
      <InlineEdit multiline label="Summary" placeholder="Add a summary" />
      <InlineEdit readOnly defaultValue="Read only" label="Plan" />
      <InlineEdit disabled defaultValue="Disabled" label="Region" />
    </div>
  )
}
