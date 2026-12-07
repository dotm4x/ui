import type { ReactNode } from 'react'

/** A comment writes names of the code between backticks, which show as code here too. */
export const prose = (text: string): ReactNode[] =>
  text
    .replaceAll(/\{@link ([^}]+)\}/g, '`$1`')
    .split('`')
    .map((part, index) =>
      index % 2 === 1 ? <code key={`${part}-${String(index)}`}>{part}</code> : part,
    )
