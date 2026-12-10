import { createContext, type ReactElement, type ReactNode, useContext } from 'react'

import { sitePath } from '#/site-path.ts'

const pathnameContext = createContext('/')

/** Gives the components of a page its address, which the server knows and the browser agrees on. */
export function PathnameProvider({
  pathname,
  children,
}: {
  pathname: string
  children: ReactNode
}): ReactElement {
  return <pathnameContext.Provider value={pathname}>{children}</pathnameContext.Provider>
}

/** The address of the page, without the folder the site is served from. */
export function usePathname(): string {
  return useContext(pathnameContext)
}

/** Goes to a page. A real anchor is clicked, so Astro's client router takes it. */
export function navigate(path: string): void {
  const anchor = document.createElement('a')

  anchor.href = sitePath(path)
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
}
