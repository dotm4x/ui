import { Bell, Box, Folder, Home, Sidebar } from '@rayscale/frontier'

// The sidebar is as tall as the window. Here it takes the height of its frame.
const frame = {
  '--frontier-sidebar-height': '28rem',
  width: '100%',
  height: '28rem',
  border: 'var(--frontier-border-width) solid var(--frontier-color-border)',
  borderRadius: 'var(--frontier-radius-lg)',
  overflow: 'hidden',
}

export default function Submenu() {
  return (
    <div style={frame}>
      <Sidebar label="Workspace">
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
              <Sidebar.Item href="#" icon={<Bell aria-hidden="true" />}>
                Notifications
              </Sidebar.Item>
              <Sidebar.MenuBadge>3</Sidebar.MenuBadge>
            </Sidebar.MenuItem>
            <Sidebar.MenuItem>
              <Sidebar.Submenu label="Projects" icon={<Folder aria-hidden="true" />} defaultOpen>
                <Sidebar.SubmenuItem href="#">Website</Sidebar.SubmenuItem>
                <Sidebar.SubmenuItem href="#">Mobile app</Sidebar.SubmenuItem>
              </Sidebar.Submenu>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
        </Sidebar.Content>
        <Sidebar.Footer>
          <Sidebar.Trigger />
        </Sidebar.Footer>
        <Sidebar.Inset>
          <main style={{ padding: 'var(--frontier-spacing-6)' }}>
            <p>A group of links that opens in place.</p>
          </main>
        </Sidebar.Inset>
      </Sidebar>
    </div>
  )
}
