import { forwardRef } from 'react'

import type {
  AnimatedIconComponent,
  AnimatedIconProps,
  CreateAnimatedIconOptions,
} from '../../types.js'

import { AnimatedIcon } from './animated-icon.js'

/** Creates an icon component with an animation of its own, on the 24-unit grid. */
export function createAnimatedIcon({
  name,
  iconNode,
  animation,
  morph,
  loop,
}: CreateAnimatedIconOptions): AnimatedIconComponent {
  const Component = Object.assign(
    forwardRef<SVGSVGElement, Omit<AnimatedIconProps, 'iconNode'>>(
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
