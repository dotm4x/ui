import type { ReactElement } from 'react'

import { BlockView } from '#/components/documentation/block-view.tsx'
import { IconAuditor } from '#/components/icon-auditor/index.ts'
import { IconScan } from '#/components/icon-auditor/scan.tsx'
import { PlaygroundFrame } from '#/components/playground/frame.tsx'

import { SiteRoot } from './site-root.tsx'

import '#/components/playground/theme/theme-editor.css'
import '#/components/playground/frame.css'

export type Tool =
  { tool: 'block'; name: string } | { tool: 'frame' } | { tool: 'audit' } | { tool: 'scan' }

function Screen(props: Tool): ReactElement {
  switch (props.tool) {
    case 'block':
      return <BlockView name={props.name} />
    case 'frame':
      return <PlaygroundFrame />
    case 'audit':
      return (
        <main>
          <IconAuditor />
        </main>
      )
    case 'scan':
    default:
      return (
        <main>
          <IconScan />
        </main>
      )
  }
}

/** The pages with no frame of the site around them. */
export default function ToolIsland({
  pathname,
  ...tool
}: Tool & { pathname: string }): ReactElement {
  return (
    <SiteRoot pathname={pathname}>
      <Screen {...tool} />
    </SiteRoot>
  )
}
