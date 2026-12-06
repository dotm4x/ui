import type { ReactElement, ReactNode } from 'react'

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { usePaginationContext } from '../context.js'
import { messages } from '../messages.js'
import type { PaginationControlProps } from '../types.js'

import '../../../internal/styles/mirrored.css'

export function PaginationControl({
  className,
  disabled,
  ...props
}: PaginationControlProps): ReactElement {
  const context = usePaginationContext('Control')
  return (
    <button
      type="button"
      {...props}
      className={classNames('frontier-pagination__control', className)}
      disabled={context.disabled || disabled}
    />
  )
}

type PaginationEdgeControlProps = PaginationControlProps & {
  defaultLabel: 'first' | 'last' | 'next' | 'previous'
  icon: ReactNode
  boundaryDisabled: boolean
  onNavigate: () => void
}

function PaginationEdgeControl({
  defaultLabel,
  icon,
  boundaryDisabled,
  onNavigate,
  onClick,
  className,
  children,
  disabled,
  ...props
}: PaginationEdgeControlProps) {
  const text = useMessages(messages)
  return (
    <PaginationControl
      aria-label={children ? undefined : text[defaultLabel]}
      {...props}
      disabled={boundaryDisabled || disabled}
      onClick={(event) => {
        onClick?.(event)
        onNavigate()
      }}
      className={classNames('frontier-pagination__edge', className)}
    >
      {children ?? icon}
    </PaginationControl>
  )
}

export function PaginationFirst(props: PaginationControlProps): ReactElement {
  const { currentPage, goToPage } = usePaginationContext('First')
  return (
    <PaginationEdgeControl
      {...props}
      defaultLabel="first"
      icon={
        <ChevronsLeft aria-hidden="true" className="frontier-mirrored frontier-pagination__icon" />
      }
      boundaryDisabled={currentPage <= 1}
      onNavigate={() => {
        goToPage(1)
      }}
    />
  )
}

export function PaginationPrevious(props: PaginationControlProps): ReactElement {
  const { currentPage, goToPage } = usePaginationContext('Previous')
  return (
    <PaginationEdgeControl
      {...props}
      defaultLabel="previous"
      icon={
        <ChevronLeft aria-hidden="true" className="frontier-mirrored frontier-pagination__icon" />
      }
      boundaryDisabled={currentPage <= 1}
      onNavigate={() => {
        goToPage(currentPage - 1)
      }}
    />
  )
}

export function PaginationNext(props: PaginationControlProps): ReactElement {
  const { currentPage, pageCount, goToPage } = usePaginationContext('Next')
  return (
    <PaginationEdgeControl
      {...props}
      defaultLabel="next"
      icon={
        <ChevronRight aria-hidden="true" className="frontier-mirrored frontier-pagination__icon" />
      }
      boundaryDisabled={currentPage >= pageCount}
      onNavigate={() => {
        goToPage(currentPage + 1)
      }}
    />
  )
}

export function PaginationLast(props: PaginationControlProps): ReactElement {
  const { currentPage, pageCount, goToPage } = usePaginationContext('Last')
  return (
    <PaginationEdgeControl
      {...props}
      defaultLabel="last"
      icon={
        <ChevronsRight aria-hidden="true" className="frontier-mirrored frontier-pagination__icon" />
      }
      boundaryDisabled={currentPage >= pageCount}
      onNavigate={() => {
        goToPage(pageCount)
      }}
    />
  )
}
