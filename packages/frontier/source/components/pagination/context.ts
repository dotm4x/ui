import { createContext, useContext } from 'react'

export interface PaginationContextValue {
  currentPage: number
  pageCount: number
  siblingCount: number
  disabled: boolean
  goToPage: (page: number) => void
}

export const paginationContext = createContext<PaginationContextValue | null>(null)

export function usePaginationContext(part: string): PaginationContextValue {
  const context = useContext(paginationContext)
  if (!context) {
    throw new Error(`Pagination.${part} must be rendered inside Pagination.`)
  }

  return context
}
