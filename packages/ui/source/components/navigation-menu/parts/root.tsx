import { NavigationMenu as BaseNavigationMenu } from '@base-ui/react/navigation-menu'
import { forwardRef, useState } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { isPinned } from '../../../internal/helpers/is-pinned.js'
import { useTravel } from '../../../internal/helpers/use-travel.js'
import { navigationMenuContext } from '../context.js'
import type { NavigationMenuProps } from '../types.js'

import { StackedRoot } from './stacked.js'

export const NavigationMenuRoot = forwardRef<HTMLElement, NavigationMenuProps>(
  function NavigationMenuRoot(
    {
      value,
      defaultValue,
      onValueChange,
      delay,
      closeDelay,
      layout = 'inline',
      revealed,
      className,
      children,
      ...props
    },
    ref,
  ) {
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? null)
    const openValue = value !== undefined ? value : uncontrolledValue
    const travel = useTravel(openValue)
    const [pinned, setPinned] = useState(false)

    const handleValueChange = (nextValue: string | null): void => {
      if (value === undefined) {
        setUncontrolledValue(nextValue)
      }

      onValueChange?.(nextValue)
    }

    if (layout === 'stacked') {
      return (
        <navigationMenuContext.Provider
          value={{ layout, value: openValue, setValue: handleValueChange }}
        >
          <StackedRoot {...props} ref={ref} className={className} revealed={revealed}>
            {children}
          </StackedRoot>
        </navigationMenuContext.Provider>
      )
    }

    return (
      <BaseNavigationMenu.Root
        {...props}
        ref={ref}
        value={openValue}
        onValueChange={(nextValue, details) => {
          if (nextValue !== null) {
            setPinned(isPinned(details.event.target))
          }

          handleValueChange(nextValue)
        }}
        delay={delay}
        closeDelay={closeDelay}
        className={classNames('m4x-navigation-menu', className)}
      >
        {children}
        <BaseNavigationMenu.Portal>
          <BaseNavigationMenu.Positioner
            className="m4x-morph-positioner m4x-navigation-menu__positioner"
            sideOffset={8}
            // Centered under its trigger, and never flush with the side of the window.
            collisionPadding={24}
            data-travel={travel}
            positionMethod={pinned ? 'fixed' : 'absolute'}
          >
            <BaseNavigationMenu.Popup
              render={<div />}
              className="m4x-floating-surface m4x-morph-popup m4x-navigation-menu__popup"
            >
              <BaseNavigationMenu.Viewport className="m4x-navigation-menu__viewport" />
            </BaseNavigationMenu.Popup>
          </BaseNavigationMenu.Positioner>
        </BaseNavigationMenu.Portal>
      </BaseNavigationMenu.Root>
    )
  },
)
