import { readFileSync } from 'node:fs'
import path from 'node:path'

import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Sidebar } from '../../../../source/components/navigation/sidebar/index.js'
import { Folder, Home } from '../../../../source/icons/index.js'

function stubMatchMedia(matches: boolean): void {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  )
}

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Sidebar', () => {
  it('toggles uncontrolled expansion and marks the active link', async () => {
    const user = userEvent.setup()

    render(
      <Sidebar defaultOpen={false}>
        <Sidebar.Header>
          <Sidebar.Brand icon={<Home aria-hidden="true" />}>Workspace</Sidebar.Brand>
          <Sidebar.Trigger />
        </Sidebar.Header>
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
            <Sidebar.GroupContent>
              <Sidebar.Menu>
                <Sidebar.MenuItem>
                  <Sidebar.Item href="/overview" icon={<Home aria-hidden="true" />} active>
                    Overview
                  </Sidebar.Item>
                </Sidebar.MenuItem>
              </Sidebar.Menu>
            </Sidebar.GroupContent>
          </Sidebar.Group>
        </Sidebar.Content>
        <Sidebar.Inset>
          <main>Page content</main>
        </Sidebar.Inset>
      </Sidebar>,
    )

    const activeLink = screen.getByRole('link', { name: 'Overview' })

    expect(activeLink).toHaveAttribute('aria-current', 'page')
    expect(activeLink).toHaveAttribute('aria-label', 'Overview')
    expect(screen.getByRole('navigation', { name: 'Sidebar' })).toHaveAttribute(
      'data-state',
      'collapsed',
    )

    await user.hover(activeLink)
    expect(activeLink).toHaveAccessibleDescription('Overview')
    await waitFor(() =>
      expect(document.querySelector('.m4x-tooltip__content--shared')).toHaveTextContent('Overview'),
    )

    await user.click(screen.getByRole('button', { name: 'Expand sidebar' }))

    expect(screen.getByRole('navigation', { name: 'Sidebar' })).toHaveAttribute(
      'data-state',
      'expanded',
    )
    expect(screen.getByRole('button', { name: 'Collapse sidebar' })).toBeVisible()
  })

  it('supports controlled expansion and reports toggle requests', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()

    const { rerender } = render(
      <Sidebar open={false} onOpenChange={onOpenChange}>
        <Sidebar.Trigger />
        <Sidebar.Content />
      </Sidebar>,
    )

    await user.click(screen.getByRole('button', { name: 'Expand sidebar' }))

    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole('navigation', { name: 'Sidebar' })).toHaveAttribute(
      'data-state',
      'collapsed',
    )

    rerender(
      <Sidebar open onOpenChange={onOpenChange}>
        <Sidebar.Trigger />
        <Sidebar.Content />
      </Sidebar>,
    )

    expect(screen.getByRole('navigation', { name: 'Sidebar' })).toHaveAttribute(
      'data-state',
      'expanded',
    )
  })

  it('supports collapsible nested navigation', async () => {
    const user = userEvent.setup()

    render(
      <Sidebar>
        <Sidebar.Content>
          <Sidebar.Menu>
            <Sidebar.MenuItem>
              <Sidebar.Submenu label="Projects" icon={<Folder aria-hidden="true" />}>
                <Sidebar.SubmenuItem href="/projects/alpha">Alpha</Sidebar.SubmenuItem>
              </Sidebar.Submenu>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
        </Sidebar.Content>
      </Sidebar>,
    )

    expect(screen.queryByRole('link', { name: 'Alpha' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Projects' }))

    expect(await screen.findByRole('link', { name: 'Alpha' })).toBeVisible()
  })

  it('keeps the submenu trigger mounted when the sidebar opens and closes', async () => {
    const user = userEvent.setup()

    render(
      <Sidebar defaultOpen={false}>
        <Sidebar.Content>
          <Sidebar.Menu>
            <Sidebar.MenuItem>
              <Sidebar.Submenu label="Projects" icon={<Folder aria-hidden="true" />}>
                <Sidebar.SubmenuItem href="/projects/alpha">Alpha</Sidebar.SubmenuItem>
              </Sidebar.Submenu>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
        </Sidebar.Content>
        <Sidebar.Footer>
          <Sidebar.Trigger />
        </Sidebar.Footer>
      </Sidebar>,
    )

    const trigger = screen.getByRole('button', { name: 'Projects' })
    await user.click(screen.getByRole('button', { name: 'Expand sidebar' }))
    expect(screen.getByRole('button', { name: 'Projects' })).toBe(trigger)
    await user.click(screen.getByRole('button', { name: 'Collapse sidebar' }))
    expect(screen.getByRole('button', { name: 'Projects' })).toBe(trigger)
  })

  it('opens the mobile sheet and closes it after navigation', async () => {
    const user = userEvent.setup()

    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation((query: string) => ({
        matches: true,
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    )

    render(
      <Sidebar>
        <Sidebar.Content>
          <Sidebar.Menu>
            <Sidebar.MenuItem>
              <Sidebar.Item href="#overview">Overview</Sidebar.Item>
            </Sidebar.MenuItem>
            <Sidebar.MenuItem>
              <Sidebar.Item label="Refresh data" onClick={() => undefined}>
                <strong>Refresh</strong>
              </Sidebar.Item>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
        </Sidebar.Content>
        <Sidebar.Footer>
          <Sidebar.Trigger />
        </Sidebar.Footer>
        <Sidebar.Inset>
          <Sidebar.Trigger />
          <main>Page</main>
        </Sidebar.Inset>
      </Sidebar>,
    )

    await user.click(screen.getByRole('button', { name: 'Open sidebar' }))

    expect(await screen.findByRole('dialog', { name: 'Sidebar' })).toBeVisible()
    expect(await screen.findByRole('navigation', { name: 'Sidebar' })).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Refresh data' }))

    expect(screen.getByRole('dialog', { name: 'Sidebar' })).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Close sidebar' }))

    // The sheet leaves with a transition, so it is gone a moment later.
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Sidebar' })).not.toBeInTheDocument()
    })

    await user.click(screen.getByRole('button', { name: 'Open sidebar' }))
    await user.click(screen.getByRole('link', { name: 'Overview' }))

    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Sidebar' })).not.toBeInTheDocument()
    })
  })

  it('drops the desktop frame of the navigation inside the mobile sheet', async () => {
    const user = userEvent.setup()
    const style = document.createElement('style')
    style.textContent = readFileSync(
      path.join(
        import.meta.dirname,
        '../../../../source/components/navigation/sidebar/sidebar.css',
      ),
      'utf8',
    )
    document.head.append(style)
    stubMatchMedia(true)

    render(
      <Sidebar>
        <Sidebar.Content>
          <Sidebar.Menu>
            <Sidebar.MenuItem>
              <Sidebar.Item href="#overview">Overview</Sidebar.Item>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
        </Sidebar.Content>
        <Sidebar.Footer>
          <Sidebar.Item href="#settings">Settings</Sidebar.Item>
        </Sidebar.Footer>
        <Sidebar.Inset>
          <Sidebar.Trigger />
          <main>Page</main>
        </Sidebar.Inset>
      </Sidebar>,
    )

    await user.click(screen.getByRole('button', { name: 'Open sidebar' }))
    const navigation = await screen.findByRole('navigation', { name: 'Sidebar' })
    const computed = getComputedStyle(navigation)

    expect(navigation.closest('.m4x-sheet')).toHaveClass('m4x-sheet--fill')
    expect(screen.getByText('Settings').closest('nav')).toBe(navigation)
    expect(computed.position).toBe('relative')
    expect(computed.marginInlineStart).toBe('0px')
    expect(computed.borderTopWidth).toBe('0px')

    style.remove()
  })

  it('toggles from the platform keyboard shortcut', async () => {
    const user = userEvent.setup()

    render(
      <Sidebar defaultOpen={false}>
        <Sidebar.Content />
      </Sidebar>,
    )

    await user.keyboard('{Control>}b{/Control}')

    expect(screen.getByRole('navigation', { name: 'Sidebar' })).toHaveAttribute(
      'data-state',
      'expanded',
    )
  })
})

describe('Sidebar current marker', () => {
  it('shares the sliding marker of the tree', () => {
    const { container } = render(
      <Sidebar>
        <Sidebar.Content>
          <Sidebar.Item active>Home</Sidebar.Item>
        </Sidebar.Content>
      </Sidebar>,
    )

    const content = container.querySelector('.m4x-sidebar__content')
    expect(content).toHaveAttribute('data-current-indicator')
    expect(content?.querySelector(':scope > .m4x-current-rail')).toBeInTheDocument()
  })

  it('marks an overlay sidebar, and only when asked', () => {
    const { container, rerender } = render(
      <Sidebar>
        <Sidebar.Inset>
          <main>Page content</main>
        </Sidebar.Inset>
      </Sidebar>,
    )
    const layout = container.querySelector('.m4x-sidebar-layout')
    expect(layout).not.toHaveAttribute('data-overlay')

    rerender(
      <Sidebar overlay>
        <Sidebar.Inset>
          <main>Page content</main>
        </Sidebar.Inset>
      </Sidebar>,
    )
    expect(container.querySelector('.m4x-sidebar-layout')).toHaveAttribute('data-overlay')
  })
})

describe('Sidebar submenu stagger', () => {
  // A stagger left on would replay whenever the sidebar is inserted into the page again.
  it('turns the stagger off once the submenu has finished moving', () => {
    vi.useFakeTimers()
    const { container } = render(
      <Sidebar>
        <Sidebar.Submenu label="Projects">
          <Sidebar.SubmenuItem href="/alpha">Alpha</Sidebar.SubmenuItem>
        </Sidebar.Submenu>
      </Sidebar>,
    )
    const submenu = () => container.querySelector('.m4x-sidebar__submenu')

    fireEvent.click(screen.getByRole('button', { name: 'Projects' }))
    expect(submenu()).toHaveAttribute('data-sidebar-stagger')

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(submenu()).not.toHaveAttribute('data-sidebar-stagger')
    vi.useRealTimers()
  })
})
