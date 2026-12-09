/** Saves a file to the visitor's computer. */
export function download(text: string, file: string): void {
  const type = file.endsWith('.css') ? 'text/css' : 'text/plain'
  const url = URL.createObjectURL(new Blob([text], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = file
  link.click()
  URL.revokeObjectURL(url)
}
