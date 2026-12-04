'use client'

import { Tabs } from '@rayscale/frontier'
import type { ReactElement, ReactNode } from 'react'

import { brandIconPaths } from './brand-icons.js'

const clients = {
  claude: 'Claude Code',
  codex: 'Codex',
  antigravity: 'Antigravity',
  copilot: 'Copilot',
  cursor: 'Cursor',
  opencode: 'OpenCode',
}

/** Instructions shown for one assistant at a time. */
export function ClientTabs({ children }: { children: ReactNode }): ReactElement {
  return (
    <Tabs defaultValue="claude" className="documentation-package-manager-tabs">
      <Tabs.List aria-label="Assistant">
        {Object.entries(clients).map(([value, label]) => (
          <Tabs.Trigger key={value} value={value}>
            {/* Codex draws its mark as a hole in a shape, so it needs the even-odd rule. */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="currentColor"
              fillRule="evenodd"
            >
              <path d={brandIconPaths[value as keyof typeof clients]} />
            </svg>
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
