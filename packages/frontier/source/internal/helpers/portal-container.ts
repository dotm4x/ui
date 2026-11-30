import { createContext, useContext } from 'react'

/**
 * Where popups render. An element in full screen shows only its own descendants,
 * so it provides itself here; otherwise popups go to the body.
 */
export const portalContainerContext = createContext<HTMLElement | null>(null)

export function usePortalContainer(): { container?: HTMLElement } {
  const container = useContext(portalContainerContext)

  return container ? { container } : {}
}
