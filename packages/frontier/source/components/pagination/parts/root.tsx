import { forwardRef, useState } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { paginationContext } from '../context.js'
import type { PaginationContextValue } from '../context.js'
import { messages } from '../messages.js'
import type { PaginationProps } from '../types.js'

import { PaginationFirst, PaginationLast, PaginationNext, PaginationPrevious } from './controls.js'
import { PaginationItems } from './items.js'

const defaultSiblingCount = 1

export const PaginationRoot = forwardRef<HTMLElement, PaginationProps>(function PaginationRoot(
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
  const text = useMessages(messages)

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

  const context: PaginationContextValue = {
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
        aria-label={text.pagination}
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
