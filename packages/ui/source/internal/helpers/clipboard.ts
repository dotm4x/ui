/** Copies text with the Clipboard API, which requires a secure context. */
export async function copyToClipboard(value: string): Promise<void> {
  const clipboard = typeof navigator === 'undefined' ? undefined : navigator.clipboard

  if (clipboard === undefined) {
    throw new Error('Clipboard is not available in this environment.')
  }

  await clipboard.writeText(value)
}
