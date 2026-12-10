import { Bell, Box, Folder, Home, Paragraph, Sidebar } from '@dotm4x/ui'

// `contained` makes the sidebar take the height of this frame instead of the window.
const frame = {
  width: '100%',
  height: '28rem',
  border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
  overflow: 'hidden',
}

export default function Submenu() {
  return (
    <div style={frame}>
      <Sidebar contained label="Workspace">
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
          <main style={{ padding: 'var(--m4x-spacing-6)' }}>
            <Paragraph>A group of links that opens in place.</Paragraph>
          </main>
        </Sidebar.Inset>
      </Sidebar>
    </div>
  )
}
