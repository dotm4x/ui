import { Card } from '@dotm4x/ui'
import type { ReactElement, ReactNode } from 'react'

export function Panel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}): ReactElement {
  return (
    <Card className={className ? `screen-panel ${className}` : 'screen-panel'}>{children}</Card>
  )
}

export const money = (value: number): string => `$${value.toLocaleString('en-US')}`
