import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import {
  BottomNavigation,
  type BottomNavigationProps,
} from '../../../../source/components/navigation/bottom-navigation/index.js'

const bar = (props: BottomNavigationProps = {}) => (
  <BottomNavigation aria-label="Main" {...props}>
    <BottomNavigation.List>
      <BottomNavigation.Item icon="h" value="home">
        Home
      </BottomNavigation.Item>
      <BottomNavigation.Item href="/search" icon="s" value="search">
        Search
      </BottomNavigation.Item>
    </BottomNavigation.List>
    <BottomNavigation.Accessory aria-label="New">+</BottomNavigation.Accessory>
  </BottomNavigation>
)

describe('BottomNavigation', () => {
  it('marks the current destination and reports a press', async () => {
    const user = userEvent.setup()
    const change = vi.fn()
    render(bar({ defaultValue: 'home', onValueChange: change }))
    const home = screen.getByRole('button', { name: 'Home' })

    expect(home).toHaveAttribute('aria-current', 'page')

    const search = screen.getByRole('link', { name: 'Search' })
    fireEvent.click(search)

    expect(search).toHaveAttribute('href', '/search')
    expect(search).toHaveAttribute('aria-current', 'page')
    expect(home).not.toHaveAttribute('aria-current')
    expect(change).toHaveBeenCalledWith('search')
    await user.click(screen.getByRole('button', { name: 'New' }))
    expect(change).toHaveBeenCalledOnce()
  })

  it('shrinks going down, and comes back going up or on focus', () => {
    const box = document.createElement('div')
    const container = { current: box }
    render(bar({ scrollBehavior: 'minimize', scrollContainer: container }))
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const scroll = (top: number) => {
      act(() => {
        box.scrollTop = top
        fireEvent.scroll(box)
      })
    }

    scroll(200)
    expect(nav).toHaveAttribute('data-minimized')

    scroll(150)
    expect(nav).not.toHaveAttribute('data-minimized')

    scroll(300)
    act(() => {
      screen.getByRole('button', { name: 'Home' }).focus()
    })
    expect(nav).not.toHaveAttribute('data-minimized')
  })

  // jsdom lays nothing out, so the places of the items are given by hand.
  it('drags the mark from the current item to another', () => {
    vi.useFakeTimers()
    const change = vi.fn()
    render(bar({ defaultValue: 'home', onValueChange: change }))
    const home = screen.getByRole('button', { name: 'Home' })
    const search = screen.getByRole('link', { name: 'Search' })
    const list = screen.getByRole('list')
    const at = (element: HTMLElement, left: number) => {
      element.getBoundingClientRect = () => new DOMRect(left, 0, 50, 40)
    }

    at(list, 0)
    at(home, 0)
    at(search, 50)
    Object.assign(list, { setPointerCapture: vi.fn(), hasPointerCapture: () => false })

    fireEvent.pointerDown(home, { button: 0, pointerId: 1, clientX: 10 })
    fireEvent.pointerMove(list, { pointerId: 1, clientX: 80 })
    fireEvent.pointerUp(list, { pointerId: 1, clientX: 80 })
    act(() => {
      vi.runAllTimers()
    })

    expect(search).toHaveAttribute('aria-current', 'page')
    expect(change).toHaveBeenCalledWith('search')
    vi.useRealTimers()
  })

  // A render in the middle of a drag measures again, which must not take the mark from the pointer.
  it('keeps the mark under the pointer when it renders during a drag', async () => {
    const view = render(bar({ defaultValue: 'home' }))
    const home = screen.getByRole('button', { name: 'Home' })
    const search = screen.getByRole('link', { name: 'Search' })
    const list = screen.getByRole('list')
    const at = (element: HTMLElement, left: number) => {
      element.getBoundingClientRect = () => new DOMRect(left, 0, 50, 40)
      Object.defineProperties(element, {
        offsetLeft: { configurable: true, value: left },
        offsetWidth: { configurable: true, value: 50 },
      })
    }

    at(list, 0)
    at(home, 0)
    at(search, 50)
    Object.assign(list, { setPointerCapture: vi.fn(), hasPointerCapture: () => false })

    fireEvent.pointerDown(home, { button: 0, pointerId: 1, clientX: 10 })
    fireEvent.pointerMove(list, { pointerId: 1, clientX: 40 })
    const mark = list.querySelector<HTMLElement>('.m4x-bottom-navigation__highlight')
    await waitFor(() => {
      expect(mark?.style.left).toBe('30px')
    })

    // The icon under the mark is the one cued.
    expect(search).toHaveAttribute('data-icon-cue', 'play')
    expect(home).toHaveAttribute('data-icon-cue', 'rest')

    view.rerender(bar({ defaultValue: 'home' }))
    await new Promise((resolve) => setTimeout(resolve, 100))

    expect(mark?.style.left).toBe('30px')
    fireEvent.pointerCancel(list, { pointerId: 1 })
    expect(search).not.toHaveAttribute('data-icon-cue')
  })

  it('reads the badge, and opens and closes the search', async () => {
    const user = userEvent.setup()
    const change = vi.fn()
    render(
      <BottomNavigation aria-label="Main" onSearchOpenChange={change}>
        <BottomNavigation.List>
          <BottomNavigation.Item badge={3} badgeLabel="3 unread" icon="i" value="inbox">
            Inbox
          </BottomNavigation.Item>
        </BottomNavigation.List>
        <BottomNavigation.Search aria-label="Find" />
      </BottomNavigation>,
    )
    expect(screen.getByRole('button', { name: /Inbox\s*, 3 unread/ })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Find' }))
    expect(screen.getByRole('searchbox', { name: 'Find' })).toHaveFocus()

    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Find' })).toHaveFocus()

    await user.click(screen.getByRole('button', { name: 'Find' }))
    await user.click(screen.getByRole('button', { name: /Inbox/ }))
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument()
    // The drag takes the press of the current one, so the click only reaches the list.
    await user.click(screen.getByRole('button', { name: 'Find' }))
    fireEvent.click(screen.getByRole('list'))
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Find' }))
    await user.click(screen.getByRole('button', { name: 'Close search' }))
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument()
    expect(change).toHaveBeenCalledTimes(8)
  })
})
