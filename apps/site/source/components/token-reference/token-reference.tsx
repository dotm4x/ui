import { Paragraph } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { createHeading } from '#/components/documentation/documentation-heading.tsx'
import { usePageData } from '#/components/documentation/page-data.tsx'

import { type TokenKind, TokenList } from './token-list.tsx'
import type { Token } from './tokens.ts'

import './token-reference.css'

const GroupHeading = createHeading('h3')

export interface TokenGroup {
  title: string
  note: string
  kind: TokenKind
  tokens: Token[]
}

/** Every variable of the styles. */
export function TokenReference(): ReactElement {
  return (
    <>
      {usePageData().tokens.map(({ title, note, kind, tokens }) => (
        <section key={title}>
          <GroupHeading id={title.toLowerCase().replaceAll(' ', '-')}>{title}</GroupHeading>
          <Paragraph>
            {note} {tokens.length} variables.
          </Paragraph>
          <TokenList kind={kind} tokens={tokens} />
        </section>
      ))}
    </>
  )
}
