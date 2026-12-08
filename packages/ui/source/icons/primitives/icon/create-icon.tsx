import { forwardRef } from 'react'

import type { CreateIconOptions, IconComponent, IconProps } from '../../types.js'

import { Icon } from './icon.js'

/** Creates an icon component from a named set of shapes on the 24-unit grid. */
export function createIcon({ name, iconNode, motion }: CreateIconOptions): IconComponent {
  const Component = Object.assign(
    forwardRef<SVGSVGElement, Omit<IconProps, 'iconNode'>>(function DrawnIcon(props, ref) {
      return <Icon motion={motion} {...props} ref={ref} iconNode={iconNode} />
    }),
    { iconNode },
  )

  Component.displayName = name

  return Component
}
