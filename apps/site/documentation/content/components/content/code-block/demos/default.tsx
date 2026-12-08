import { CodeBlock } from '@dotm4x/ui'

const code = `import { Button } from '@dotm4x/ui'

export function Example() {
  return <Button>Save</Button>
}`

export default function Default() {
  return (
    <CodeBlock>
      <CodeBlock.Header>
        <CodeBlock.Title>example.tsx</CodeBlock.Title>
        <CodeBlock.Actions>
          <CodeBlock.CopyButton value={code} label="Copy code" />
        </CodeBlock.Actions>
      </CodeBlock.Header>
      <CodeBlock.Content>{code}</CodeBlock.Content>
    </CodeBlock>
  )
}
