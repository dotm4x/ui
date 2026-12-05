import { InlineEdit } from '@rayscale/frontier'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <InlineEdit multiline label="Summary" placeholder="Add a summary" />
      <InlineEdit readOnly defaultValue="Read only" label="Plan" />
      <InlineEdit disabled defaultValue="Disabled" label="Region" />
    </div>
  )
}
