import { Activity, Box, Home, Sidebar } from '@rayscale/frontier'

// The sidebar is as tall as the window. Here it takes the height of its frame.
const frame = {
  '--frontier-sidebar-height': '28rem',
  width: '100%',
  height: '28rem',
  border: 'var(--frontier-border-width) solid var(--frontier-color-border)',
  borderRadius: 'var(--frontier-radius-lg)',
  overflow: 'hidden',
}

export default function Collapsed() {
  return (
    <div style={frame}>
      <Sidebar label="Workspace" defaultOpen={false}>
        <Sidebar.Header>
          <Sidebar.Brand icon={<Box aria-hidden="true" />}>Acme</Sidebar.Brand>
        </Sidebar.Header>
        <Sidebar.Content>
          <Sidebar.Menu>
            <Sidebar.MenuItem>
              <Sidebar.Item href="#" icon={<Home aria-hidden="true" />} active>
                Overview
              </Sidebar.Item>
            </Sidebar.MenuItem>
            <Sidebar.MenuItem>
              <Sidebar.Item href="#" icon={<Activity aria-hidden="true" />}>
                Activity
              </Sidebar.Item>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
        </Sidebar.Content>
        <Sidebar.Footer>
          <Sidebar.Trigger />
        </Sidebar.Footer>
        <Sidebar.Inset>
          <main style={{ padding: 'var(--frontier-spacing-6)' }}>
            <p>Collapsed to icons, with the labels shown on hover.</p>
          </main>
        </Sidebar.Inset>
      </Sidebar>
    </div>
  )
}
