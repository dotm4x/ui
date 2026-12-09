/** Saves a stylesheet to the visitor's computer. */
export function downloadCss(css: string, file: string): void {
  const url = URL.createObjectURL(new Blob([css], { type: 'text/css' }))
  const link = document.createElement('a')
  link.href = url
  link.download = file
  link.click()
  URL.revokeObjectURL(url)
}
