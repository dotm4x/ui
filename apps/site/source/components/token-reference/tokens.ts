export interface TToken {
  name: string
  value: string
}

/**
 * The variables a stylesheet declares for the light mode, in the order written. A later block that
 * redeclares one, as the dark mode does, is left out.
 */
export function readTokens(css: string): TToken[] {
  const tokens = new Map<string, string>()
  const plain = css.replaceAll(/\/\*[\s\S]*?\*\//g, '')

  for (const [, name = '', value = ''] of plain.matchAll(/(--frontier-[\w-]+)\s*:\s*([^;]+);/g)) {
    if (!tokens.has(name)) {
      tokens.set(name, value.replaceAll(/\s+/g, ' ').trim())
    }
  }

  return [...tokens].map(([name, value]) => ({ name, value }))
}
