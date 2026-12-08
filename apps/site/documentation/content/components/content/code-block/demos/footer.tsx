import { CodeBlock } from '@dotm4x/ui'

export default function Footer() {
  return (
    <CodeBlock>
      <CodeBlock.Content>{'pnpm add @dotm4x/ui'}</CodeBlock.Content>
      <CodeBlock.Footer>Run it in the root of your project.</CodeBlock.Footer>
    </CodeBlock>
  )
}
