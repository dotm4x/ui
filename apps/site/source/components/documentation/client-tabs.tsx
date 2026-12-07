'use client'

import { Antigravity, Claude, Codex, Copilot, Cursor, Opencode, Tabs } from '@rayscale/frontier'
import type { ReactElement, ReactNode } from 'react'

const clients = {
  claude: { label: 'Claude Code', Mark: Claude },
  codex: { label: 'Codex', Mark: Codex },
  antigravity: { label: 'Antigravity', Mark: Antigravity },
  copilot: { label: 'Copilot', Mark: Copilot },
  cursor: { label: 'Cursor', Mark: Cursor },
  opencode: { label: 'OpenCode', Mark: Opencode },
}

/** Instructions shown for one assistant at a time. */
export function ClientTabs({ children }: { children: ReactNode }): ReactElement {
  return (
    <Tabs defaultValue="claude" className="documentation-package-manager-tabs">
      <Tabs.List aria-label="Assistant">
        {Object.entries(clients).map(([value, { label, Mark }]) => (
          <Tabs.Trigger key={value} value={value}>
            <Mark size={14} />
            {label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {children}
    </Tabs>
  )
}

export function ClientTab(props: {
  client: keyof typeof clients
  children: ReactNode
}): ReactElement {
  return <Tabs.Content value={props.client}>{props.children}</Tabs.Content>
}
