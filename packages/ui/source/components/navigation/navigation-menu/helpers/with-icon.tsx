import type { ReactNode } from 'react'

import { Stack } from '../../../layout/stack/index.js'

/** The icon beside the label, which stays one block however many lines it holds. */
export function withIcon(icon: ReactNode, children: ReactNode): ReactNode {
  if (!icon) {
    return children
  }

  return (
    <>
      <span className="m4x-navigation-menu__icon" aria-hidden="true">
        {icon}
      </span>
      <Stack gap={1} render={<span />}>
        {children}
      </Stack>
    </>
  )
}
