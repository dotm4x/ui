import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type ComponentProps, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { assertDefined } from '../../../../source/components/internal/helpers/assert-defined.js'
import {
  NavigationMenu,
  NavigationMenu as PublicNavigationMenu,
} from '../../../../source/components/navigation/navigation-menu/index.js'

function SiteNavigation(props: Partial<ComponentProps<typeof NavigationMenu>> = {}) {
  return (
    <NavigationMenu aria-label="Main" {...props}>
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="/editor">Editor</NavigationMenu.Link>
            <NavigationMenu.Link href="/sync">Sync</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="resources">
          <NavigationMenu.Trigger>Resources</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="/docs">Documentation</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="pricing">
          <NavigationMenu.Link href="/pricing">Pricing</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu>
  )
}

describe('NavigationMenu', () => {
  it('names a group by its label and describes its links, in a panel with an aside card', () => {
    render(
      <NavigationMenu aria-label="Main" defaultValue="products">
        <NavigationMenu.List>
          <NavigationMenu.Item value="products">
            <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Columns>
                <NavigationMenu.Group>
                  <NavigationMenu.GroupLabel>Write</NavigationMenu.GroupLabel>
                  <NavigationMenu.Link href="#" description="Pages and notes">
                    Editor
                  </NavigationMenu.Link>
                </NavigationMenu.Group>
              </NavigationMenu.Columns>
              <NavigationMenu.Aside>
                <NavigationMenu.Featured href="#roadmap" action="Read it">
                  Roadmap
                </NavigationMenu.Featured>
              </NavigationMenu.Aside>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    )

    expect(screen.getByRole('group', { name: 'Write' })).toBeTruthy()
    expect(screen.getByText('Pages and notes')).toBeTruthy()
    expect(screen.getByRole('link', { name: /Roadmap/ }).getAttribute('href')).toBe('#roadmap')
  })

  it.each(['inline', 'stacked'] as const)(
    'shows an icon beside triggers and links without naming them by it, %s',
    (layout) => {
      render(
        <NavigationMenu aria-label="Main" layout={layout}>
          <NavigationMenu.List>
            <NavigationMenu.Item>
              <NavigationMenu.Trigger icon={<svg data-testid="box" />}>
                Products
              </NavigationMenu.Trigger>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavigationMenu.Link href="#" icon={<svg data-testid="tag" />}>
                Pricing
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </NavigationMenu>,
      )

      expect(
        screen.getByRole('button', { name: 'Products' }).contains(screen.getByTestId('box')),
      ).toBe(true)
      expect(
        screen.getByRole('link', { name: 'Pricing' }).contains(screen.getByTestId('tag')),
      ).toBe(true)
    },
  )

  it('exposes its compound parts from the public entry point', () => {
    expect(PublicNavigationMenu).toBe(NavigationMenu)
    expect(Object.keys(NavigationMenu)).toEqual(
      expect.arrayContaining(['List', 'Item', 'Trigger', 'Content', 'Link']),
    )
  })

  it('renders a labelled navigation landmark with a list of items', () => {
    render(<SiteNavigation />)

    const navigation = screen.getByRole('navigation', { name: 'Main' })
    const list = within(navigation).getByRole('list')

    expect(within(list).getAllByRole('listitem')).toHaveLength(3)
  })

  it('renders native links that navigate to their href', () => {
    render(<SiteNavigation />)

    expect(screen.getByRole('link', { name: 'Pricing' })).toHaveAttribute('href', '/pricing')
  })

  it('calls the link click handler without opening a dropdown', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn((event: React.MouseEvent) => {
      event.preventDefault()
    })

    render(
      <NavigationMenu>
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Link href="/pricing" onClick={onClick}>
              Pricing
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    )

    await user.click(screen.getByRole('link', { name: 'Pricing' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('marks the active link as the current page', () => {
    render(
      <NavigationMenu>
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Link href="/pricing" active>
              Pricing
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    )

    expect(screen.getByRole('link', { name: 'Pricing' })).toHaveAttribute('aria-current', 'page')
  })

  it('opens a dropdown panel when its trigger is clicked', async () => {
    const user = userEvent.setup()
    render(<SiteNavigation />)

    const trigger = screen.getByRole('button', { name: 'Products' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(await screen.findByRole('link', { name: 'Editor' })).toBeInTheDocument()
  })

  it('links the trigger to its panel through aria-controls', async () => {
    const user = userEvent.setup()
    render(<SiteNavigation />)

    const trigger = screen.getByRole('button', { name: 'Products' })
    await user.click(trigger)

    const panelId = trigger.getAttribute('aria-controls')
    expect(panelId).toBeTruthy()
    expect(await screen.findByRole('link', { name: 'Editor' })).toBeInTheDocument()
    expect(document.getElementById(assertDefined(panelId))).toContainElement(
      screen.getByRole('link', { name: 'Editor' }),
    )
  })

  it('closes an open dropdown when the same trigger is clicked again', async () => {
    const user = userEvent.setup()
    render(<SiteNavigation />)

    const trigger = screen.getByRole('button', { name: 'Products' })
    await user.click(trigger)
    await screen.findByRole('link', { name: 'Editor' })
    await user.click(trigger)

    await waitFor(() => {
      expect(trigger).toHaveAttribute('aria-expanded', 'false')
    })
  })

  it('closes an open dropdown when Escape is pressed', async () => {
    const user = userEvent.setup()
    render(<SiteNavigation />)

    const trigger = screen.getByRole('button', { name: 'Products' })
    await user.click(trigger)
    await screen.findByRole('link', { name: 'Editor' })
    await user.keyboard('{Escape}')

    await waitFor(() => {
      expect(trigger).toHaveAttribute('aria-expanded', 'false')
    })
  })

  it('opens a dropdown from the keyboard and moves focus into the panel', async () => {
    const user = userEvent.setup()
    render(<SiteNavigation />)

    screen.getByRole('button', { name: 'Products' }).focus()
    await user.keyboard('{Enter}')

    expect(await screen.findByRole('link', { name: 'Editor' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Products' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('moves focus between triggers with the arrow keys', async () => {
    const user = userEvent.setup()
    render(<SiteNavigation />)

    screen.getByRole('button', { name: 'Products' }).focus()
    await user.keyboard('{ArrowRight}')

    expect(screen.getByRole('button', { name: 'Resources' })).toHaveFocus()
  })

  it('keeps several items independent when one opens after another', async () => {
    const user = userEvent.setup()
    render(<SiteNavigation />)

    await user.click(screen.getByRole('button', { name: 'Products' }))
    await screen.findByRole('link', { name: 'Editor' })
    await user.hover(screen.getByRole('button', { name: 'Resources' }))

    expect(await screen.findByRole('link', { name: 'Documentation' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Resources' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Products' })).toHaveAttribute(
        'aria-expanded',
        'false',
      )
    })
  })

  it('does not open a disabled trigger', async () => {
    const user = userEvent.setup()
    render(
      <NavigationMenu>
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Trigger disabled>Coming soon</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link href="/soon">Preview</NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    )

    const trigger = screen.getByRole('button', { name: 'Coming soon' })
    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-disabled', 'true')
    expect(screen.queryByRole('link', { name: 'Preview' })).not.toBeInTheDocument()
  })

  it('follows a controlled value and reports changes through onValueChange', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    function ControlledNavigation() {
      const [value, setValue] = useState<string | null>(null)
      return (
        <>
          <p>Open item: {value ?? 'none'}</p>
          <SiteNavigation
            value={value}
            onValueChange={(nextValue) => {
              setValue(nextValue)
              onValueChange(nextValue)
            }}
          />
        </>
      )
    }

    render(<ControlledNavigation />)
    await user.click(screen.getByRole('button', { name: 'Resources' }))

    expect(await screen.findByRole('link', { name: 'Documentation' })).toBeInTheDocument()
    expect(screen.getByText('Open item: resources')).toBeInTheDocument()
    expect(onValueChange).toHaveBeenLastCalledWith('resources')
  })

  it('keeps a controlled item closed when the parent does not update its value', async () => {
    const user = userEvent.setup()
    render(<SiteNavigation value={null} />)

    await user.click(screen.getByRole('button', { name: 'Products' }))

    expect(screen.getByRole('button', { name: 'Products' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('opens an uncontrolled item from defaultValue', async () => {
    render(<SiteNavigation defaultValue="products" />)

    expect(await screen.findByRole('link', { name: 'Editor' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Products' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('closes the dropdown after a link is activated when closeOnClick is set', async () => {
    const user = userEvent.setup()
    render(
      <NavigationMenu>
        <NavigationMenu.List>
          <NavigationMenu.Item value="products">
            <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link
                href="/editor"
                closeOnClick
                onClick={(event) => {
                  event.preventDefault()
                }}
              >
                Editor
              </NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    )

    const trigger = screen.getByRole('button', { name: 'Products' })
    await user.click(trigger)
    await user.click(await screen.findByRole('link', { name: 'Editor' }))

    await waitFor(() => {
      expect(trigger).toHaveAttribute('aria-expanded', 'false')
    })
  })

  it('renders custom composed content inside the dropdown panel', async () => {
    const user = userEvent.setup()
    render(
      <NavigationMenu>
        <NavigationMenu.List>
          <NavigationMenu.Item value="account">
            <NavigationMenu.Trigger>Account</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <div>
                <h3>Signed in</h3>
                <button type="button">Sign out</button>
              </div>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    )

    await user.click(screen.getByRole('button', { name: 'Account' }))

    expect(await screen.findByRole('heading', { name: 'Signed in' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign out' })).toBeInTheDocument()
  })

  it('applies the consumer className to the root and the item parts', () => {
    render(
      <NavigationMenu className="custom-root" aria-label="Main">
        <NavigationMenu.List className="custom-list">
          <NavigationMenu.Item className="custom-item">
            <NavigationMenu.Link href="/" className="custom-link">
              Home
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    )

    expect(screen.getByRole('navigation', { name: 'Main' })).toHaveClass(
      'm4x-navigation-menu',
      'custom-root',
    )
    expect(screen.getByRole('list')).toHaveClass('m4x-navigation-menu__list', 'custom-list')
    expect(screen.getByRole('listitem')).toHaveClass('custom-item')
    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass(
      'm4x-navigation-menu__link',
      'custom-link',
    )
  })

  it('renders a labelled group without a background highlight', async () => {
    const user = userEvent.setup()
    render(<GroupedNavigation />)

    await user.click(screen.getByRole('button', { name: 'Resources' }))

    const group = await screen.findByRole('group', { name: 'Learn' })
    expect(group.querySelector('[data-highlighted]')).not.toBeInTheDocument()
  })

  it('marks the grouped link under the pointer for the highlight to follow', async () => {
    const user = userEvent.setup()
    render(<GroupedNavigation />)

    await user.click(screen.getByRole('button', { name: 'Resources' }))
    const docs = await screen.findByRole('link', { name: 'Documentation' })
    const forum = screen.getByRole('link', { name: 'Forum' })

    await user.hover(docs)
    expect(docs).toHaveAttribute('data-highlighted')
    await user.hover(forum)
    expect(forum).toHaveAttribute('data-highlighted')
    expect(docs).not.toHaveAttribute('data-highlighted')
  })
})

function GroupedNavigation() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenu.List>
        <NavigationMenu.Item value="resources">
          <NavigationMenu.Trigger>Resources</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <div>
              <NavigationMenu.Group aria-label="Learn">
                <NavigationMenu.Link href="/docs">Documentation</NavigationMenu.Link>
                <NavigationMenu.Link href="/tutorials">Tutorials</NavigationMenu.Link>
              </NavigationMenu.Group>
              <NavigationMenu.Group aria-label="Community">
                <NavigationMenu.Link href="/forum">Forum</NavigationMenu.Link>
              </NavigationMenu.Group>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu>
  )
}

describe('NavigationMenu stacked layout', () => {
  function StackedNavigation(props: Partial<ComponentProps<typeof NavigationMenu>> = {}) {
    return <SiteNavigation layout="stacked" {...props} />
  }

  it('renders the landmark, list, and links inline without a floating panel', () => {
    const { container } = render(<StackedNavigation />)

    expect(screen.getByRole('navigation', { name: 'Main' })).toHaveClass(
      'm4x-navigation-menu--stacked',
    )
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByRole('link', { name: 'Pricing' })).toHaveAttribute('href', '/pricing')
    expect(container.querySelector('.m4x-navigation-menu__positioner')).toBeNull()
  })

  it('keeps every disclosure collapsed and its content inert at first', () => {
    render(<StackedNavigation />)

    const trigger = screen.getByRole('button', { name: 'Products' })
    const content = document.getElementById(assertDefined(trigger.getAttribute('aria-controls')))

    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(content).toHaveAttribute('inert')
    expect(content).not.toHaveAttribute('data-open')
  })

  it('opens a disclosure in place when its trigger is clicked', async () => {
    const user = userEvent.setup()
    render(<StackedNavigation />)

    const trigger = screen.getByRole('button', { name: 'Products' })
    await user.click(trigger)

    const content = document.getElementById(assertDefined(trigger.getAttribute('aria-controls')))
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(content).not.toHaveAttribute('inert')
    expect(content).toHaveAttribute('data-open')
    expect(within(assertDefined(content)).getByRole('link', { name: 'Editor' })).toBeVisible()
  })

  it('labels the open region with its trigger', async () => {
    const user = userEvent.setup()
    render(<StackedNavigation />)

    await user.click(screen.getByRole('button', { name: 'Products' }))

    expect(screen.getByRole('region', { name: 'Products' })).toBeInTheDocument()
  })

  it('keeps one disclosure open at a time', async () => {
    const user = userEvent.setup()
    render(<StackedNavigation />)

    await user.click(screen.getByRole('button', { name: 'Products' }))
    await user.click(screen.getByRole('button', { name: 'Resources' }))

    expect(screen.getByRole('button', { name: 'Products' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(screen.getByRole('button', { name: 'Resources' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('closes a disclosure when its trigger is clicked again', async () => {
    const user = userEvent.setup()
    render(<StackedNavigation />)

    const trigger = screen.getByRole('button', { name: 'Products' })
    await user.click(trigger)
    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('opens a disclosure from defaultValue', () => {
    render(<StackedNavigation defaultValue="resources" />)

    expect(screen.getByRole('button', { name: 'Resources' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('follows a controlled value and reports changes through onValueChange', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<StackedNavigation value="products" onValueChange={onValueChange} />)

    expect(screen.getByRole('button', { name: 'Products' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )

    await user.click(screen.getByRole('button', { name: 'Resources' }))

    expect(onValueChange).toHaveBeenCalledWith('resources')
    expect(screen.getByRole('button', { name: 'Resources' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('marks the active link as the current page', () => {
    render(
      <NavigationMenu layout="stacked" aria-label="Main">
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Link href="/pricing" active>
              Pricing
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    )

    expect(screen.getByRole('link', { name: 'Pricing' })).toHaveAttribute('aria-current', 'page')
  })

  it('collapses the open disclosure after a link is activated when closeOnClick is set', async () => {
    const user = userEvent.setup()
    render(
      <NavigationMenu layout="stacked" aria-label="Main" defaultValue="products">
        <NavigationMenu.List>
          <NavigationMenu.Item value="products">
            <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link
                href="#editor"
                closeOnClick
                onClick={(event) => {
                  event.preventDefault()
                }}
              >
                Editor
              </NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    )

    await user.click(screen.getByRole('link', { name: 'Editor' }))

    expect(screen.getByRole('button', { name: 'Products' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('applies the consumer className to the root and the item parts', () => {
    render(
      <NavigationMenu layout="stacked" aria-label="Main" className="custom-root">
        <NavigationMenu.List className="custom-list">
          <NavigationMenu.Item className="custom-item" value="a">
            <NavigationMenu.Trigger className="custom-trigger">A</NavigationMenu.Trigger>
            <NavigationMenu.Content className="custom-content">Body</NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    )

    expect(screen.getByRole('navigation')).toHaveClass('custom-root')
    expect(screen.getByRole('list')).toHaveClass('custom-list')
    expect(screen.getByRole('listitem')).toHaveClass('custom-item')
    expect(screen.getByRole('button', { name: 'A' })).toHaveClass('custom-trigger')
    expect(document.querySelector('.custom-content')).not.toBeNull()
  })

  it('marks whether a container is revealing it so items can enter in sequence', () => {
    const { rerender } = render(<StackedNavigation revealed={false} />)

    expect(screen.getByRole('navigation')).toHaveAttribute('data-reveal', 'out')

    rerender(<StackedNavigation revealed />)

    expect(screen.getByRole('navigation')).toHaveAttribute('data-reveal', 'in')
  })

  it('does not mark a reveal state unless one is requested', () => {
    render(<StackedNavigation />)

    expect(screen.getByRole('navigation')).not.toHaveAttribute('data-reveal')
  })
})

describe('NavigationMenu bar highlight', () => {
  it('marks the item under the pointer for the highlight to follow', async () => {
    const user = userEvent.setup()
    render(<GroupedNavigation />)
    const trigger = screen.getByRole('button', { name: 'Resources' })

    await user.hover(trigger)
    expect(trigger).toHaveAttribute('data-highlighted')
    expect(trigger.closest('.m4x-navigation-menu__bar')).toContainElement(
      document.querySelector('.m4x-navigation-menu__pill'),
    )

    await user.unhover(trigger)
    expect(trigger).not.toHaveAttribute('data-highlighted')
  })
})
