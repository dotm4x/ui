const linkSchemes = new Set(['http:', 'https:', 'mailto:', 'tel:'])
const imageSchemes = new Set(['http:', 'https:', 'blob:'])
const inlineImage = /^data:image\/(?:avif|gif|jpeg|png|webp);base64,/i

/** The scheme an address asks for, or nothing for an address relative to the page. */
function getScheme(url: string): string | undefined {
  // Browsers ignore spaces and control characters inside a scheme, so they are ignored here too.
  const compact = Array.from(url)
    .filter((character) => character > ' ')
    .join('')

  return /^[a-z][a-z\d+.-]*:/i.exec(compact)?.[0].toLowerCase()
}

/** Whether a link may be followed: it cannot run code. */
export function isSafeLink(url: string): boolean {
  const scheme = getScheme(url)

  return scheme === undefined || linkSchemes.has(scheme)
}

/** Whether an image may be loaded from an address. */
export function isSafeImage(url: string): boolean {
  const scheme = getScheme(url)

  return scheme === undefined || imageSchemes.has(scheme) || inlineImage.test(url)
}

/** A typed address as a link, which gets `https` when it is only a domain. */
export function toLink(typed: string): string | undefined {
  const url = typed.trim()

  if (!url || !isSafeLink(url)) {
    return undefined
  }

  const domain = getScheme(url) === undefined && /^[\w-]+(?:\.[\w-]+)+(?:[/?#]|$)/.test(url)

  if (url.includes('@') && !url.includes('/') && getScheme(url) === undefined) {
    return `mailto:${url}`
  }

  return domain ? `https://${url}` : url
}
