import { forwardRef } from 'react'

import { AnimatedIcon } from './animated-icon.js'
import type {
  TAnimatedIconComponent,
  TAnimatedIconProps,
  TCreateAnimatedIconOptions,
} from './types.js'

/** Creates an icon component with an animation of its own, on the 24-unit grid. */
export function createAnimatedIcon({
  name,
  iconNode,
  animation,
  morph,
  loop,
}: TCreateAnimatedIconOptions): TAnimatedIconComponent {
  const Component = Object.assign(
    forwardRef<SVGSVGElement, Omit<TAnimatedIconProps, 'iconNode'>>(
      function IconComponent(props, ref) {
        return (
          <AnimatedIcon
            {...props}
            ref={ref}
            animation={animation}
            iconNode={iconNode}
            loop={loop}
          />
        )
      },
    ),
    { iconNode, animation, morph, loop },
  )

  Component.displayName = name

  return Component
}
