import { createElement, forwardRef } from 'react'

import { classNames } from '../../../components/internal/helpers/class-names.js'
import type { IconProps } from '../../types.js'

import './icon.css'

export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(props, ref) {
  const { animate, className, iconNode, motion, size, ...rest } = props

  return (
    <svg
      {...rest}
      ref={ref}
      aria-hidden="true"
      className={classNames('m4x-icon', className)}
      data-animate={animate === true ? '' : undefined}
      data-motion={motion}
      // A size that was asked for is kept: the scale of the controls leaves this icon alone.
      data-sized={size === undefined ? undefined : ''}
      fill="none"
      focusable="false"
      height={size ?? 24}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
      width={size ?? 24}
      xmlns="http://www.w3.org/2000/svg"
    >
      {iconNode.map(([tag, attributes], index) =>
        createElement(tag, {
          ...attributes,
          ...(motion === 'draw' ? { pathLength: 1 } : {}),
          key: index,
        }),
      )}
    </svg>
  )
})
