import { forwardRef, useState } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { paginationContext } from '../context.js'
import type { TPaginationContextValue } from '../context.js'
import type { TPaginationProps } from '../types.js'

import { PaginationFirst, PaginationLast, PaginationNext, PaginationPrevious } from './controls.js'
import { PaginationItems } from './items.js'

const defaultSiblingCount = 1

export const PaginationRoot = forwardRef<HTMLElement, TPaginationProps>(function PaginationRoot(
  {
    page,
    defaultPage = 1,
    pageCount,
    onPageChange,
    siblingCount = defaultSiblingCount,
    showFirstLast = false,
    disabled = false,
    size = 'medium',
    children,
    className,
    ...props
  },
  ref,
) {
  const [uncontrolledPage, setUncontrolledPage] = useState(defaultPage)
  const currentPage = Math.min(
    Math.max(Math.floor(page ?? uncontrolledPage), 1),
    Math.max(pageCount, 1),
  )

  const goToPage = (target: number) => {
    if (disabled || target === currentPage || target < 1 || target > pageCount) {
      return
    }

    setUncontrolledPage(target)
    onPageChange?.(target)
  }

  const context: TPaginationContextValue = {
    currentPage,
    pageCount,
    siblingCount: Math.max(0, Math.floor(siblingCount)),
    disabled,
    goToPage,
  }

  return (
    <paginationContext.Provider value={context}>
      <nav
        ref={ref}
        aria-label="Pagination"
        {...props}
        className={classNames('frontier-pagination', `frontier-pagination--${size}`, className)}
        data-disabled={disabled || undefined}
      >
        {children ?? (
          <>
            {showFirstLast && <PaginationFirst />}
            <PaginationPrevious />
            <PaginationItems />
            <PaginationNext />
            {showFirstLast && <PaginationLast />}
          </>
        )}
      </nav>
    </paginationContext.Provider>
  )
})
