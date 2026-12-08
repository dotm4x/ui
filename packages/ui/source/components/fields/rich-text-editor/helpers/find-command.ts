// A slash at the start of a word, and what is typed after it, up to the caret.
const command = /(?:^|\s)\/([^\s/]{0,30})$/

/** The command being typed at the end of a text: where its slash is, and what follows it. */
export function findCommand(text: string): { query: string; start: number } | undefined {
  const query = command.exec(text)?.[1]

  return query === undefined ? undefined : { query, start: text.length - query.length - 1 }
}
