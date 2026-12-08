import { createContext, useContext } from 'react'

export interface SidebarContextValue {
  open: boolean
  mobile: boolean
  mobileOpen: boolean
  sidebarId: string
  setOpen: (open: boolean) => void
  setMobileOpen: (open: boolean) => void
  toggleSidebar: () => void
}

export const sidebarContext = createContext<SidebarContextValue | null>(null)

export function useSidebarContext(componentName: string): SidebarContextValue {
  const context = useContext(sidebarContext)

  if (!context) {
    throw new Error(`${componentName} must be used within Sidebar.`)
  }

  return context
}
