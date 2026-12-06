'use client'

import {
  forwardRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'

import { Search as SearchIcon, X } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { bottomNavigationContext } from './context.js'
import { BottomNavigationList } from './list.js'
import { messages } from './messages.js'
import type {
  BottomNavigationAccessoryProps,
  BottomNavigationItemProps,
  BottomNavigationPanelProps,
  BottomNavigationProps,
  BottomNavigationSearchProps,
} from './types.js'

import '../../internal/styles/visually-hidden.css'
import './bottom-navigation.css'

/** How far the scroll has to go one way, in pixels, before the bar answers. */
const threshold = 6

const inAccessory = (target: EventTarget) =>
  target instanceof Element && target.closest('.frontier-bottom-navigation__accessory') !== null

/** Whether the person is going down the page. Going up, or being near the top, says no. */
function useScrollingDown(
  enabled: boolean,
  container: BottomNavigationProps['scrollContainer'],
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

const Root = forwardRef<HTMLElement, BottomNavigationProps>(function BottomNavigation(
  {
    value: controlled,
    defaultValue,
    onValueChange,
    labels = 'below',
    scrollBehavior = 'none',
    scrollContainer,
    searchOpen: controlledSearch,
    onSearchOpenChange,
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
  const [ownSearch, setOwnSearch] = useState(false)
  const searchOpen = controlledSearch ?? ownSearch

  return (
    <bottomNavigationContext.Provider
      value={{
        value: controlled ?? own,
        choose: (next) => {
          setOwn(next)
          onValueChange?.(next)
        },
        searchOpen,
        setSearchOpen: (open) => {
          if (open !== searchOpen) {
            setOwnSearch(open)
            onSearchOpenChange?.(open)
          }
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
        data-searching={searchOpen ? '' : undefined}
        // A press on a destination grows the bar back, and so does reaching it with the keyboard.
        // The accessory leaves it as it is: its action does not change where the person is.
        onClick={(event) => {
          onClick?.(event)

          // A press on the current destination is taken by its drag, so the bar hears it here.
          if ((event.target as Element).closest('.frontier-bottom-navigation__list')) {
            if (searchOpen) {
              setOwnSearch(false)
              onSearchOpenChange?.(false)
            }
          }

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

const Item = forwardRef<HTMLElement, BottomNavigationItemProps>(function BottomNavigationItem(
  { value, icon, badge, badgeLabel, children, href, className, onClick, ...props },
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
          {Boolean(badge) && <span className="frontier-bottom-navigation__badge">{badge}</span>}
        </span>
        <span className="frontier-bottom-navigation__label">{children}</span>
        {Boolean(badge) && (
          <span className="frontier-visually-hidden">, {badgeLabel ?? badge}</span>
        )}
      </Element>
    </li>
  )
})

const Accessory = forwardRef<HTMLButtonElement, BottomNavigationAccessoryProps>(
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

const Panel = forwardRef<HTMLDivElement, BottomNavigationPanelProps>(function BottomNavigationPanel(
  { className, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={classNames('frontier-bottom-navigation__panel', className)}
    />
  )
})

const Search = forwardRef<HTMLInputElement, BottomNavigationSearchProps>(
  function BottomNavigationSearch(
    { 'aria-label': label, className, closeLabel: closeLabelProp, onKeyDown, onSearch, ...props },
    ref,
  ) {
    const text = useMessages(messages)
    const closeLabel = closeLabelProp ?? text.closeSearch

    const bar = useContext(bottomNavigationContext)
    const input = useRef<HTMLInputElement>(null)
    const button = useRef<HTMLButtonElement>(null)
    const returnFocus = useRef(false)
    const open = bar?.searchOpen ?? false
    useImperativeHandle<HTMLInputElement | null, HTMLInputElement | null>(ref, () => input.current)

    useEffect(() => {
      if (open) {
        input.current?.focus()
      } else if (returnFocus.current) {
        returnFocus.current = false
        button.current?.focus()
      }
    }, [open])

    if (!bar) {
      throw new Error('BottomNavigation.Search must be inside BottomNavigation')
    }

    const close = () => {
      returnFocus.current = true
      bar.setSearchOpen(false)
    }

    // One surface for both, so that it can ease from a button into a field and back.
    return (
      <form
        className={classNames('frontier-bottom-navigation__search', className)}
        data-open={open ? '' : undefined}
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          onSearch?.(input.current?.value ?? '')
        }}
      >
        {open ? (
          <>
            <span aria-hidden="true" className="frontier-bottom-navigation__icon">
              <SearchIcon />
            </span>
            <input
              placeholder={label}
              {...props}
              ref={input}
              aria-label={label}
              className="frontier-bottom-navigation__search-input"
              type="search"
              onKeyDown={(event) => {
                onKeyDown?.(event)

                if (event.key === 'Escape' && !event.defaultPrevented) {
                  event.preventDefault()
                  close()
                }
              }}
            />
            <button
              aria-label={closeLabel}
              className="frontier-bottom-navigation__search-close"
              type="button"
              onClick={close}
            >
              <X />
            </button>
          </>
        ) : (
          <button
            ref={button}
            aria-expanded={false}
            aria-label={label}
            className="frontier-bottom-navigation__search-trigger"
            data-icon-press=""
            type="button"
            onClick={() => {
              bar.setSearchOpen(true)
            }}
          >
            <SearchIcon />
          </button>
        )}
      </form>
    )
  },
)

export interface BottomNavigationComponent extends ForwardRefExoticComponent<
  BottomNavigationProps & RefAttributes<HTMLElement>
> {
  /** The floating group of destinations. */
  List: typeof BottomNavigationList
  /** One destination: a button, or a link when it has `href`. */
  Item: typeof Item
  /** A round action beside the list. */
  Accessory: typeof Accessory
  /** Content of your own above the bar, such as a player. It joins the bar when it minimizes. */
  Panel: typeof Panel
  /** A round button apart from the list that opens into a search field. */
  Search: typeof Search
}

/** A floating bar of destinations at the bottom of the screen. */
export const BottomNavigation: BottomNavigationComponent = Object.assign(Root, {
  List: BottomNavigationList,
  Item,
  Accessory,
  Panel,
  Search,
})
