import { cloneElement, type ReactElement } from 'react'

import { Separator } from '../../../content/separator/separator.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { omitUndefined } from '../../../internal/helpers/omit-undefined.js'
import { useControlGroupOrientation } from '../context.js'
import type { ControlGroupSeparatorProps, ControlGroupTextProps } from '../types.js'

export function ControlGroupSeparator({
  className,
  orientation,
  ...props
}: ControlGroupSeparatorProps): ReactElement {
  const groupOrientation = useControlGroupOrientation()
  const resolvedOrientation =
    orientation ?? (groupOrientation === 'vertical' ? 'horizontal' : 'vertical')

  return (
    <Separator {...props} orientation={resolvedOrientation} {...omitUndefined({ className })} />
  )
}

export function ControlGroupText({
  children,
  className,
  render,
  ...props
}: ControlGroupTextProps): ReactElement {
  const classes = classNames('m4x-control-group__text', className)

  if (render) {
    return cloneElement(render, {
      ...props,
      className: classNames(render.props.className, classes),
      children,
    })
  }

  return (
    <span {...props} className={classes}>
      {children}
    </span>
  )
}
