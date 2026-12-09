'use client'

import { CodeBlock } from '@dotm4x/ui'
import { type ReactElement, useState } from 'react'

import { HighlightedContent } from './highlighted-code.tsx'

interface PackageManagerTabsProps {
  pnpm: string
  npm: string
  yarn: string
  bun: string
}

const managers = ['pnpm', 'npm', 'yarn', 'bun'] as const

/** A command shown for each package manager, in one block: only the command moves. */
export function PackageManagerTabs(props: PackageManagerTabsProps): ReactElement {
  const [manager, setManager] = useState<(typeof managers)[number]>('pnpm')

  return (
    <CodeBlock className="documentation-code">
      <CodeBlock.Tabs
        value={manager}
        onValueChange={(next) => {
          const chosen = managers.find((one) => one === next)

          if (chosen) {
            setManager(chosen)
          }
        }}
      >
        <CodeBlock.Header>
          <CodeBlock.TabList aria-label="Package manager">
            {managers.map((one) => (
              <CodeBlock.Tab key={one} value={one}>
                {one}
              </CodeBlock.Tab>
            ))}
          </CodeBlock.TabList>
          <CodeBlock.Actions>
            <CodeBlock.CopyButton value={props[manager]} />
          </CodeBlock.Actions>
        </CodeBlock.Header>
        {managers.map((one) => (
          <CodeBlock.Panel key={one} value={one}>
            <HighlightedContent code={props[one]} language="bash" />
          </CodeBlock.Panel>
        ))}
      </CodeBlock.Tabs>
    </CodeBlock>
  )
}
