import { Activity, Box, Home, Paragraph, Sidebar } from '@dotm4x/ui'

// `overlay` floats the expanded sidebar over the page, so the page never moves when it opens or closes.
const frame = {
  width: '100%',
  height: '28rem',
  border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
  overflow: 'hidden',
}

export default function Overlay() {
  return (
    <div style={frame}>
      <Sidebar contained overlay label="Workspace">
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
          <main style={{ padding: 'var(--m4x-spacing-6)' }}>
            <Paragraph>The page stays in place while the sidebar opens over it.</Paragraph>
          </main>
        </Sidebar.Inset>
      </Sidebar>
    </div>
  )
}
