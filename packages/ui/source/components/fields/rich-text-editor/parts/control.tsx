import type { MouseEvent, ReactElement, ReactNode } from 'react'

import { Button } from '../../../actions/button/index.js'
import { Toolbar } from '../../../actions/toolbar/index.js'
import { Tooltip } from '../../../overlays/tooltip/index.js'
import { Toggle } from '../../../selection/toggle/index.js'

interface ControlProps {
  children: ReactNode
  label: string
  onClick: () => void
  disabled?: boolean | undefined
  /** Makes it a toggle, which shows whether it applies to the selection. */
  pressed?: boolean | undefined
}

/** One button of a toolbar of the editor. */
export function Control({
  children,
  label,
  disabled,
  pressed,
  onClick,
}: ControlProps): ReactElement {
  return (
    <Tooltip content={label}>
      <Toolbar.Button
        aria-label={label}
        className="m4x-rich-text-editor__control"
        disabled={disabled === true}
        render={
          pressed === undefined ? (
            <Button size="icon-small" variant="ghost" />
          ) : (
            <Toggle pressed={pressed} size="small" />
          )
        }
        onClick={onClick}
      >
        {children}
      </Toolbar.Button>
    </Tooltip>
  )
}

/** Keeps the caret in the text while a button is pressed with a pointer. */
export function keepSelection(event: MouseEvent): void {
  if (event.target instanceof Element && event.target.closest('button')) {
    event.preventDefault()
  }
}
