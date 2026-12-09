import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { CodeBlock } from './code-block.js'
import { useHighlightedCode } from './highlighter.js'

const meta = {
  title: 'Components/CodeBlock',
  component: CodeBlock,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['default', 'danger'],
    },
    size: {
      control: 'inline-radio',
      options: ['default', 'small'],
    },
  },
  args: {
    variant: 'default',
    size: 'medium',
  },
  decorators: [
    (StoryCase) => (
      <div style={{ width: 640 }}>
        <StoryCase />
      </div>
    ),
  ],
  render: (args) => (
    <CodeBlock {...args}>
      <CodeBlock.Header>
        <CodeBlock.Title>app/api/chat/route.ts</CodeBlock.Title>
        <CodeBlock.Actions>
          <CodeBlock.CopyButton
            value={'export async function GET() {\n  return Response.json({ ok: true });\n}'}
          />
        </CodeBlock.Actions>
      </CodeBlock.Header>
      <CodeBlock.Content>
        {'export async function GET() {\n  return Response.json({ ok: true });\n}'}
      </CodeBlock.Content>
    </CodeBlock>
  ),
} satisfies Meta<typeof CodeBlock>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the default example of the code block.' } } },
}

export const FloatingActions: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'When Actions is a direct child of CodeBlock, it floats and appears on hover or focus.',
      },
    },
  },
  render: () => (
    <CodeBlock>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value="pnpm add @dotm4x/ui" />
      </CodeBlock.Actions>
      <CodeBlock.Content lineNumbers>
        {'$ pnpm add @dotm4x/ui\nPackages: +4\nDone.'}
      </CodeBlock.Content>
    </CodeBlock>
  ),
}

export const LineNumbers: StoryCase = {
  parameters: {
    docs: { description: { story: 'Shows the line numbers example of the code block.' } },
  },
  render: (args) => (
    <CodeBlock {...args}>
      <CodeBlock.Header>
        <CodeBlock.Title>src/greeting.ts</CodeBlock.Title>
      </CodeBlock.Header>
      <CodeBlock.Content lineNumbers startLine={12}>
        {'export function greet(name: string) {\n  return `Hello, ${name}!`;\n}'}
      </CodeBlock.Content>
    </CodeBlock>
  ),
}

export const Diff: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the diff example of the code block.' } } },
  render: (args) => (
    <CodeBlock {...args}>
      <CodeBlock.Header>
        <CodeBlock.Title>src/greeting.ts</CodeBlock.Title>
      </CodeBlock.Header>
      <CodeBlock.Content>
        <CodeBlock.Line>export function greet(name: string) {'{'}</CodeBlock.Line>
        <CodeBlock.Line variant="removed">{'  return `Hello, ${name}`;'}</CodeBlock.Line>
        <CodeBlock.Line variant="added">{'  return `Hello, ${name}!`;'}</CodeBlock.Line>
        <CodeBlock.Line variant="highlighted">{'}'}</CodeBlock.Line>
      </CodeBlock.Content>
    </CodeBlock>
  ),
}

export const Wrap: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the wrap example of the code block.' } } },
  args: {
    size: 'small',
  },
  render: (args) => (
    <CodeBlock {...args}>
      <CodeBlock.Content wrap>
        {
          'Error: The request is too large. Remove some messages or summarize the conversation before trying again.'
        }
      </CodeBlock.Content>
    </CodeBlock>
  ),
}

function HighlightedExample() {
  const code = `export function greet(name: string) {
  return \`Hello, \${name}!\`;
}`
  const lines = useHighlightedCode(code, 'tsx')

  return (
    <CodeBlock>
      <CodeBlock.Header>
        <CodeBlock.Title>src/greeting.ts</CodeBlock.Title>
        <CodeBlock.Actions>
          <CodeBlock.CopyButton value={code} />
        </CodeBlock.Actions>
      </CodeBlock.Header>
      <CodeBlock.Content>
        {lines.map((line, index) => (
          <CodeBlock.Line key={index}>{line}</CodeBlock.Line>
        ))}
      </CodeBlock.Content>
    </CodeBlock>
  )
}

export const Highlighted: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'The optional highlighter returns one React node list per line and uses Shiki.',
      },
    },
  },
  render: () => <HighlightedExample />,
}

function TabsExample() {
  const files: { [name: string]: string } = {
    'route.ts': 'export async function POST() {\n  return Response.json({ ok: true });\n}',
    'chat.tsx': 'export function Chat() {\n  return null;\n}',
  }
  const [file, setFile] = useState('route.ts')

  return (
    <CodeBlock>
      <CodeBlock.Tabs
        value={file}
        onValueChange={(next) => {
          if (next) {
            setFile(next)
          }
        }}
      >
        <CodeBlock.Header>
          <CodeBlock.TabList aria-label="Files">
            {Object.keys(files).map((name) => (
              <CodeBlock.Tab key={name} value={name}>
                {name}
              </CodeBlock.Tab>
            ))}
          </CodeBlock.TabList>
          <CodeBlock.Actions>
            <CodeBlock.CopyButton value={files[file] ?? ''} />
          </CodeBlock.Actions>
        </CodeBlock.Header>
        {Object.entries(files).map(([name, code]) => (
          <CodeBlock.Panel key={name} value={name}>
            <CodeBlock.Content>{code}</CodeBlock.Content>
          </CodeBlock.Panel>
        ))}
      </CodeBlock.Tabs>
    </CodeBlock>
  )
}

export const Tabs: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Several codes in one block. The tabs sit in the header, and only the panel moves when one is chosen.',
      },
    },
  },
  render: () => <TabsExample />,
}
