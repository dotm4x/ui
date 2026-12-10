import { Box, Paragraph, Sidebar } from '@dotm4x/ui'

const items = [
  {
    id: 'guide',
    label: 'Guide',
    children: [
      { id: 'install', label: 'Installation', href: '#' },
      { id: 'usage', label: 'Usage', href: '#' },
    ],
  },
  { id: 'changelog', label: 'Changelog', href: '#' },
]

// `contained` makes the sidebar take the height of this frame instead of the window.
const frame = {
  width: '100%',
  height: '28rem',
  border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
  overflow: 'hidden',
}

export default function Tree() {
  return (
    <div style={frame}>
      <Sidebar contained label="Documentation">
        <Sidebar.Header>
          <Sidebar.Brand icon={<Box aria-hidden="true" />}>Acme</Sidebar.Brand>
        </Sidebar.Header>
        <Sidebar.Content>
          <Sidebar.Tree aria-label="Documentation" items={items} defaultExpandedIds={['guide']} />
        </Sidebar.Content>
        <Sidebar.Footer>
          <Sidebar.Trigger />
        </Sidebar.Footer>
        <Sidebar.Inset>
          <main style={{ padding: 'var(--m4x-spacing-6)' }}>
            <Paragraph>A tree of pages inside the sidebar.</Paragraph>
          </main>
        </Sidebar.Inset>
      </Sidebar>
    </div>
  )
}
