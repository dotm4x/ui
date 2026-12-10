// The site can live under a folder of a domain, such as `/ui`. Next prefixes its own links
// and files; the anchors written by hand go through here.
export const basePath = (import.meta.env.PUBLIC_BASE_PATH as string | undefined) ?? ''

/** The address of a page of the site, under the folder it is served from. */
export function sitePath(path: string, base: string = basePath): string {
  if (!base || !path.startsWith('/') || path.startsWith('//')) {
    return path
  }

  return path === '/' ? base : `${base}${path}`
}

/** The path of the app for an address of the browser, or nothing when it is outside the site. */
export function appPath(pathname: string, base: string = basePath): string | undefined {
  if (!base) {
    return pathname
  }

  if (pathname === base) {
    return '/'
  }

  return pathname.startsWith(`${base}/`) ? pathname.slice(base.length) : undefined
}
