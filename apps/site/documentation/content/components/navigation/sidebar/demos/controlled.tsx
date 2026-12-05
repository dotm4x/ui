import { Bell, Home, Sidebar } from '@rayscale/frontier'
import { useState } from 'react'

export default function Demo() {
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState('home')

  return (
    <div style={{ width: '100%', height: '20rem' }}>
      <Sidebar contained keyboardShortcut="m" open={open} onOpenChange={setOpen}>
        <Sidebar.Content>
          <Sidebar.Menu>
            <Sidebar.MenuItem>
              <Sidebar.Item
                icon={<Home aria-hidden="true" />}
                tooltip="Home page"
                active={page === 'home'}
                onClick={() => {
                  setPage('home')
                }}
              >
                Home
              </Sidebar.Item>
            </Sidebar.MenuItem>
            <Sidebar.MenuItem>
              <Sidebar.Item
                icon={<Bell aria-hidden="true" />}
                tooltip="Your alerts"
                active={page === 'alerts'}
                onClick={() => {
                  setPage('alerts')
                }}
              >
                Alerts
              </Sidebar.Item>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
        </Sidebar.Content>
        <Sidebar.Footer>
          <Sidebar.Trigger />
        </Sidebar.Footer>
        <Sidebar.Inset>
          <main style={{ padding: 'var(--frontier-spacing-6)' }}>
            {open ? 'Open' : 'Collapsed'}
          </main>
        </Sidebar.Inset>
      </Sidebar>
    </div>
  )
}
