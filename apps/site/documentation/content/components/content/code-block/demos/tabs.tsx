import { CodeBlock } from '@dotm4x/ui'
import { useState } from 'react'

const commands: { [manager: string]: string } = {
  pnpm: 'pnpm add @dotm4x/ui',
  npm: 'npm install @dotm4x/ui',
  yarn: 'yarn add @dotm4x/ui',
}

export default function Tabs() {
  const [manager, setManager] = useState('pnpm')

  return (
    <CodeBlock>
      <CodeBlock.Tabs
        value={manager}
        onValueChange={(next) => {
          if (next) {
            setManager(next)
          }
        }}
      >
        <CodeBlock.Header>
          <CodeBlock.TabList aria-label="Package manager">
            {Object.keys(commands).map((name) => (
              <CodeBlock.Tab key={name} value={name}>
                {name}
              </CodeBlock.Tab>
            ))}
          </CodeBlock.TabList>
          <CodeBlock.Actions>
            <CodeBlock.CopyButton value={commands[manager] ?? ''} />
          </CodeBlock.Actions>
        </CodeBlock.Header>
        {Object.entries(commands).map(([name, command]) => (
          <CodeBlock.Panel key={name} value={name}>
            <CodeBlock.Content>{command}</CodeBlock.Content>
          </CodeBlock.Panel>
        ))}
      </CodeBlock.Tabs>
    </CodeBlock>
  )
}
