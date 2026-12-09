'use client'

import { CodeBlock, useHighlightedCode } from '@dotm4x/ui'
import type { ReactElement } from 'react'

interface HighlightedCodeProps {
  code: string
  language: string
  title?: string | undefined
}

/** The lines of a code with syntax highlighting, for a block that has its own header. */
export function HighlightedContent({
  code,
  language,
}: Pick<HighlightedCodeProps, 'code' | 'language'>): ReactElement {
  const lines = useHighlightedCode(code, language)

  return (
    <CodeBlock.Content>
      {lines.map((line, index) => (
        <CodeBlock.Line key={index}>{line}</CodeBlock.Line>
      ))}
    </CodeBlock.Content>
  )
}

/** A code block with syntax highlighting and a copy button. */
export function HighlightedCode({ code, language, title }: HighlightedCodeProps): ReactElement {
  return (
    <CodeBlock className="documentation-code">
      <CodeBlock.Header>
        <CodeBlock.Title>{title ?? language}</CodeBlock.Title>
        <CodeBlock.Actions>
          <CodeBlock.CopyButton value={code} />
        </CodeBlock.Actions>
      </CodeBlock.Header>
      <HighlightedContent code={code} language={language} />
    </CodeBlock>
  )
}
