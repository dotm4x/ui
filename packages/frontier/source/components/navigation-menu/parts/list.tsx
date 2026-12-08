import { NavigationMenu as BaseNavigationMenu } from '@base-ui/react/navigation-menu'
import { forwardRef, useId } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { mark } from '../../../internal/helpers/mark.js'
import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { useNavigationMenuContext } from '../context.js'
import type { NavigationMenuItemProps, NavigationMenuListProps } from '../types.js'

import { StackedItem, StackedList } from './stacked.js'

const items = '.frontier-navigation-menu__trigger, .frontier-navigation-menu__link'

export const NavigationMenuList = forwardRef<HTMLUListElement, NavigationMenuListProps>(
  function NavigationMenuList({ className, ...props }, ref) {
    const { layout } = useNavigationMenuContext()

    if (layout === 'stacked') {
      return <StackedList {...props} ref={ref} className={className} />
    }

    return (
      // The highlight sits beside the list: a list may only hold items.
      <div
        className="frontier-navigation-menu__bar"
        onPointerOver={(event) => {
          mark(event.currentTarget, event.target, items)
        }}
        onPointerLeave={(event) => {
          mark(event.currentTarget, null, items)
        }}
        onFocus={(event) => {
          mark(event.currentTarget, event.target, items)
        }}
        onBlur={(event) => {
          mark(event.currentTarget, event.relatedTarget, items)
        }}
      >
        {/* With nothing under the pointer, it rests on the item whose panel is open. */}
        <AnimatedHighlight
          attributes={['data-highlighted', 'aria-expanded']}
          className="frontier-navigation-menu__pill"
          selector="[data-highlighted], div:not(:has([data-highlighted])) [aria-expanded='true']"
        />
        <BaseNavigationMenu.List
          {...props}
          ref={ref}
          className={classNames('frontier-navigation-menu__list', className)}
        />
      </div>
    )
  },
)

export const NavigationMenuItem = forwardRef<HTMLLIElement, NavigationMenuItemProps>(
  function NavigationMenuItem({ value, className, ...props }, ref) {
    const { layout } = useNavigationMenuContext()
    const generatedValue = useId()
    const itemValue = value ?? generatedValue

    if (layout === 'stacked') {
      return <StackedItem {...props} ref={ref} value={value} className={className} />
    }

    return (
      <BaseNavigationMenu.Item
        {...props}
        ref={ref}
        value={itemValue}
        className={classNames('frontier-navigation-menu__item', className)}
      />
    )
  },
)
