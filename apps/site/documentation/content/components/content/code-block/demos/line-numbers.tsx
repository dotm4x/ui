import { CodeBlock } from '@dotm4x/ui'

const code = `pnpm add @dotm4x/ui
pnpm install
pnpm dev`

export default function LineNumbers() {
  return (
    <CodeBlock>
      <CodeBlock.Content lineNumbers>{code}</CodeBlock.Content>
    </CodeBlock>
  )
}
