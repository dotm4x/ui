import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import {
  BottomNavigation,
  type TBottomNavigationProps,
} from '../../../source/components/bottom-navigation/index.js'

const bar = (props: TBottomNavigationProps = {}) => (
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
})
