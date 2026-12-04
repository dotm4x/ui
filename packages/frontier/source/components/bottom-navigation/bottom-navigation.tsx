'use client'

import {
  forwardRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
  useContext,
  useEffect,
  useState,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import { bottomNavigationContext } from './context.js'
import { BottomNavigationList } from './list.js'
import type {
  TBottomNavigationAccessoryProps,
  TBottomNavigationItemProps,
  TBottomNavigationProps,
} from './types.js'

import './bottom-navigation.css'

/** How far the scroll has to go one way, in pixels, before the bar answers. */
const threshold = 6

const inAccessory = (target: EventTarget) =>
  target instanceof Element && target.closest('.frontier-bottom-navigation__accessory') !== null

/** Whether the person is going down the page. Going up, or being near the top, says no. */
function useScrollingDown(
  enabled: boolean,
  container: TBottomNavigationProps['scrollContainer'],
): [boolean, (down: boolean) => void] {
  const [down, setDown] = useState(false)

  useEffect(() => {
    if (!enabled) {
      return undefined
    }

    const box = container?.current
    const target: EventTarget = box ?? window
    const read = () => (box ? box.scrollTop : window.scrollY)
    let from = read()

    const follow = () => {
      const at = read()

      // At the very top the bar is whole, however it got there.
      if (at <= 0) {
        setDown(false)
        from = at
      } else if (Math.abs(at - from) >= threshold) {
        setDown(at > from)
        from = at
      }
    }

    target.addEventListener('scroll', follow, { passive: true })

    return () => {
      target.removeEventListener('scroll', follow)
    }
  }, [container, enabled])

  return [enabled && down, setDown]
}

const Root = forwardRef<HTMLElement, TBottomNavigationProps>(function BottomNavigation(
  {
    value: controlled,
    defaultValue,
    onValueChange,
    labels = 'below',
    scrollBehavior = 'none',
    scrollContainer,
    placement = 'fixed',
    className,
    onFocus,
    onClick,
    ...props
  },
  ref,
) {
  const [own, setOwn] = useState(defaultValue)
  const [down, setDown] = useScrollingDown(scrollBehavior !== 'none', scrollContainer)

  return (
    <bottomNavigationContext.Provider
      value={{
        value: controlled ?? own,
        choose: (next) => {
          setOwn(next)
          onValueChange?.(next)
        },
      }}
    >
      <nav
        {...props}
        ref={ref}
        className={classNames(
          'frontier-bottom-navigation',
          `frontier-bottom-navigation--${placement}`,
          `frontier-bottom-navigation--labels-${labels}`,
          className,
        )}
        data-hidden={down && scrollBehavior === 'hide' ? '' : undefined}
        data-minimized={down && scrollBehavior === 'minimize' ? '' : undefined}
        // A press on a destination grows the bar back, and so does reaching it with the keyboard.
        // The accessory leaves it as it is: its action does not change where the person is.
        onClick={(event) => {
          onClick?.(event)

          if (!inAccessory(event.target)) {
            setDown(false)
          }
        }}
        onFocus={(event) => {
          onFocus?.(event)

          if (event.target.matches(':focus-visible') && !inAccessory(event.target)) {
            setDown(false)
          }
        }}
      />
    </bottomNavigationContext.Provider>
  )
})

const Item = forwardRef<HTMLElement, TBottomNavigationItemProps>(function BottomNavigationItem(
  { value, icon, children, href, className, onClick, ...props },
  ref,
) {
  const bar = useContext(bottomNavigationContext)

  if (!bar) {
    throw new Error('BottomNavigation.Item must be inside BottomNavigation')
  }

  const Element = href === undefined ? 'button' : 'a'

  return (
    <li>
      <Element
        {...(href === undefined ? { type: 'button' as const } : { href })}
        {...props}
        ref={ref as never}
        aria-current={bar.value === value ? 'page' : undefined}
        data-selected={bar.value === value ? '' : undefined}
        data-selector-item=""
        data-value={value}
        // A link would otherwise be picked up by the browser's own drag.
        draggable={false}
        className={classNames('frontier-bottom-navigation__item', className)}
        data-icon-press=""
        onClick={(event: never) => {
          onClick?.(event)
          bar.choose(value)
        }}
      >
        <span aria-hidden="true" className="frontier-bottom-navigation__icon">
          {icon}
        </span>
        <span className="frontier-bottom-navigation__label">{children}</span>
      </Element>
    </li>
  )
})

const Accessory = forwardRef<HTMLButtonElement, TBottomNavigationAccessoryProps>(
  function BottomNavigationAccessory({ className, type = 'button', ...props }, ref) {
    return (
      <button
        {...props}
        ref={ref}
        className={classNames('frontier-bottom-navigation__accessory', className)}
        data-icon-press=""
        type={type}
      />
    )
  },
)

export interface TBottomNavigationComponent extends ForwardRefExoticComponent<
  TBottomNavigationProps & RefAttributes<HTMLElement>
> {
  /** The floating group of destinations. */
  List: typeof BottomNavigationList
  /** One destination: a button, or a link when it has `href`. */
  Item: typeof Item
  /** A round action beside the list. */
  Accessory: typeof Accessory
}

/** A floating bar of destinations at the bottom of the screen. */
export const BottomNavigation: TBottomNavigationComponent = Object.assign(Root, {
  List: BottomNavigationList,
  Item,
  Accessory,
})
