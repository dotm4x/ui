import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Sidebar } from '../../../../source/components/navigation/sidebar/sidebar.js'
import {
  moveTreeNode,
  Tree as PublicTree,
  Tree,
} from '../../../../source/components/navigation/tree/index.js'
import type { TreeNode } from '../../../../source/components/navigation/tree/types.js'
import { Box, FileText, Home } from '../../../../source/icons/index.js'

const items: TreeNode[] = [
  {
    id: 'intro',
    label: 'Introduction',
    href: '/docs',
    icon: <Home aria-hidden="true" />,
  },
  {
    id: 'components',
    label: 'Components',
    icon: <Box aria-hidden="true" />,
    children: [
      {
        id: 'overview',
        label: 'Overview',
        href: '/docs/components',
      },
      {
        id: 'button',
        label: 'Button',
        href: '/docs/components/button',
        icon: <FileText aria-hidden="true" />,
      },
      {
        id: 'nested',
        label: 'Nested',
        children: [
          {
            id: 'deep',
            label: 'Deep link',
            href: '/docs/components/button/deep',
          },
        ],
      },
    ],
  },
  {
    id: 'installation',
    label: 'Installation',
    href: '/docs/installation',
  },
]

function treeRow(name: string): HTMLElement {
  const row = screen.getByText(name).closest<HTMLElement>('[data-tree-row]')

  if (!row) {
    throw new Error(`Missing tree row ${name}`)
  }

  return row
}

describe('Tree', () => {
  it('renders items as a labelled navigation list', () => {
    render(<Tree aria-label="Contents" items={items} />)

    const list = screen.getByRole('list', { name: 'Contents' })
    expect(list).toHaveClass('m4x-tree')
    expect(within(list).getByRole('link', { name: 'Introduction' })).toHaveAttribute(
      'href',
      '/docs',
    )
    expect(within(list).getByRole('button', { name: 'Components' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('animates added rows in and keeps removed rows until their exit finishes', async () => {
    const alpha: TreeNode = { id: 'a', label: 'Alpha', href: '/a' }
    const beta: TreeNode = { id: 'b', label: 'Beta', href: '/b' }
    const { container, rerender } = render(<Tree aria-label="Contents" items={[alpha]} />)

    expect(container.querySelector('.m4x-tree__size')).toBeInTheDocument()

    rerender(<Tree aria-label="Contents" items={[alpha, beta]} />)
    expect(treeRow('Beta')).toBeInTheDocument()

    rerender(<Tree aria-label="Contents" items={[alpha]} />)
    expect(treeRow('Beta')).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.queryByText('Beta')).not.toBeInTheDocument()
    })
  })

  it('marks the active link with aria-current', () => {
    render(<Tree activeId="button" aria-label="Contents" items={items} />)

    expect(screen.getByRole('link', { name: 'Button' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('button', { name: 'Components' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('moves the animated highlight to the hovered row', async () => {
    const user = userEvent.setup()
    render(<Tree aria-label="Contents" items={items} />)

    const intro = screen.getByRole('link', { name: 'Introduction' })
    const installation = screen.getByRole('link', { name: 'Installation' })

    await user.hover(intro)
    expect(intro).toHaveAttribute('data-highlighted')

    await user.hover(installation)
    expect(intro).not.toHaveAttribute('data-highlighted')
    expect(installation).toHaveAttribute('data-highlighted')

    await user.unhover(installation)
    expect(installation).not.toHaveAttribute('data-highlighted')
  })

  it('keeps a tab stop when the focused row is removed', () => {
    const { rerender } = render(
      <Tree
        aria-label="Contents"
        items={[
          { id: 'a', label: 'Alpha', href: '/alpha' },
          { id: 'b', label: 'Beta', href: '/beta' },
        ]}
      />,
    )

    const beta = treeRow('Beta')
    act(() => {
      beta.focus()
    })
    expect(beta).toHaveAttribute('tabindex', '0')

    rerender(<Tree aria-label="Contents" items={[{ id: 'a', label: 'Alpha', href: '/alpha' }]} />)

    expect(treeRow('Alpha')).toHaveAttribute('tabindex', '0')
  })

  it('finds the first enabled row inside a disabled branch', () => {
    render(
      <Tree
        aria-label="Contents"
        defaultExpandedIds={['group']}
        items={[
          {
            id: 'group',
            label: 'Group',
            disabled: true,
            children: [{ id: 'child', label: 'Child', href: '/child' }],
          },
        ]}
      />,
    )

    expect(treeRow('Child')).toHaveAttribute('tabindex', '0')
  })

  it('moves the animated highlight to the focused row', () => {
    render(<Tree aria-label="Contents" items={items} />)

    const intro = screen.getByRole('link', { name: 'Introduction' })
    const installation = screen.getByRole('link', { name: 'Installation' })

    intro.focus()
    expect(intro).toHaveAttribute('data-highlighted')

    installation.focus()
    expect(intro).not.toHaveAttribute('data-highlighted')
    expect(installation).toHaveAttribute('data-highlighted')
  })

  describe('hover highlight', () => {
    it('stays on the last row while the pointer crosses the space between rows', async () => {
      const user = userEvent.setup()
      const { container } = render(<Tree aria-label="Contents" items={items} />)

      const intro = screen.getByRole('link', { name: 'Introduction' })
      await user.hover(intro)
      expect(intro).toHaveAttribute('data-highlighted')

      const list = container.querySelector('.m4x-tree')
      if (!list) {
        throw new Error('The tree did not render')
      }

      fireEvent.pointerOver(list)
      expect(intro).toHaveAttribute('data-highlighted')
    })

    it('does not return to a row that was only clicked once the pointer leaves', async () => {
      const user = userEvent.setup()
      render(<Tree aria-label="Contents" items={items} />)

      const intro = screen.getByRole('link', { name: 'Introduction' })
      const installation = screen.getByRole('link', { name: 'Installation' })

      await user.click(intro)
      await user.hover(installation)
      expect(installation).toHaveAttribute('data-highlighted')

      await user.unhover(installation)
      expect(installation).not.toHaveAttribute('data-highlighted')
      expect(intro).not.toHaveAttribute('data-highlighted')
    })

    it('lets the current row take the hover highlight like any other row', async () => {
      const user = userEvent.setup()
      render(<Tree activeId="installation" aria-label="Contents" items={items} />)

      const current = screen.getByRole('link', { name: 'Installation' })

      await user.hover(current)
      expect(current).toHaveAttribute('data-highlighted')
    })
  })

  it('renders branch rows with tree-owned layout classes', () => {
    render(<Tree aria-label="Contents" items={items} />)

    const branch = screen.getByRole('button', { name: 'Components' })

    expect(branch).toHaveClass('m4x-tree__row', 'm4x-tree__row--branch')
    expect(branch.className).not.toContain('m4x-button')
  })

  it('expands and collapses a branch with the disclosure button', async () => {
    const user = userEvent.setup()
    render(<Tree aria-label="Contents" items={items} />)

    const branch = screen.getByRole('button', { name: 'Components' })
    expect(branch).toHaveAttribute('aria-expanded', 'false')

    await user.click(branch)
    expect(branch).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Overview' })).toBeInTheDocument()

    await user.click(branch)
    expect(branch).toHaveAttribute('aria-expanded', 'false')
  })

  it('supports controlled expansion', async () => {
    const user = userEvent.setup()
    const onExpandedChange = vi.fn()
    render(
      <Tree
        aria-label="Contents"
        expandedIds={['components']}
        items={items}
        onExpandedChange={onExpandedChange}
      />,
    )

    const branch = screen.getByRole('button', { name: 'Components' })
    expect(branch).toHaveAttribute('aria-expanded', 'true')

    await user.click(branch)
    expect(onExpandedChange).toHaveBeenCalledWith([])
  })

  it('collapses branches and hides children in compact mode', async () => {
    const user = userEvent.setup()
    const onCompactBranchClick = vi.fn()
    render(
      <Tree
        aria-label="Contents"
        compact
        defaultExpandedIds={['components']}
        items={items}
        onCompactBranchClick={onCompactBranchClick}
      />,
    )

    const branch = screen.getByRole('button', { name: 'Components' })
    expect(branch).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: 'Overview' })).not.toBeInTheDocument()

    await user.click(branch)

    expect(onCompactBranchClick).toHaveBeenCalledTimes(1)
    expect(branch).toHaveAttribute('aria-expanded', 'false')
  })

  it('omits the icon slot when a node has no icon', () => {
    render(
      <Tree
        aria-label="Contents"
        items={[
          {
            id: 'with-icon',
            label: 'With icon',
            href: '/with-icon',
            icon: <Home aria-hidden="true" />,
          },
          { id: 'without-icon', label: 'Without icon', href: '/without-icon' },
        ]}
      />,
    )

    const row = screen.getByRole('link', { name: 'Without icon' })
    expect(row.querySelector('.m4x-tree__icon')).toBeNull()
    expect(row.firstElementChild).toHaveClass('m4x-tree__label')
  })

  it('supports default expanded ids', () => {
    render(<Tree aria-label="Contents" defaultExpandedIds={['components']} items={items} />)

    expect(screen.getByRole('button', { name: 'Components' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('auto-expands the ancestors of the active item', async () => {
    render(<Tree activeId="deep" aria-label="Contents" items={items} />)

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Components' })).toHaveAttribute(
        'aria-expanded',
        'true',
      )
      expect(screen.getByRole('button', { name: 'Nested' })).toHaveAttribute(
        'aria-expanded',
        'true',
      )
    })
    expect(screen.getByRole('link', { name: 'Deep link' })).toHaveAttribute('aria-current', 'page')
  })

  describe('current indicator', () => {
    it('renders a marker that follows the current row, and marks that row', () => {
      const { container } = render(
        <Tree activeId="button" aria-label="Contents" expandedIds={['components']} items={items} />,
      )

      expect(container.querySelector('.m4x-tree__rail')).toBeInTheDocument()
      expect(screen.getByRole('link', { name: 'Button' })).toHaveAttribute('data-current')
      expect(screen.getByRole('link', { name: 'Overview' })).not.toHaveAttribute('data-current')
    })

    it('stays on the closed branch that holds the current row', () => {
      render(<Tree activeId="button" aria-label="Contents" expandedIds={[]} items={items} />)

      expect(screen.getByRole('button', { name: 'Components' })).toHaveAttribute('data-current')
      expect(screen.getByRole('link', { name: 'Button', hidden: true })).not.toHaveAttribute(
        'data-current',
      )
    })

    it('stays on the nearest visible branch when the branch inside it is closed too', () => {
      render(
        <Tree activeId="deep" aria-label="Contents" expandedIds={['components']} items={items} />,
      )

      expect(screen.getByRole('button', { name: 'Nested' })).toHaveAttribute('data-current')
      expect(screen.getByRole('button', { name: 'Components' })).not.toHaveAttribute('data-current')
    })

    it('follows the current row when the active item changes', () => {
      const { rerender } = render(<Tree activeId="intro" aria-label="Contents" items={items} />)

      expect(screen.getByRole('link', { name: 'Introduction' })).toHaveAttribute('data-current')

      rerender(<Tree activeId="installation" aria-label="Contents" items={items} />)

      expect(screen.getByRole('link', { name: 'Introduction' })).not.toHaveAttribute('data-current')
      expect(screen.getByRole('link', { name: 'Installation' })).toHaveAttribute('data-current')
    })

    it('marks itself as ready to draw the indicator once it is running', () => {
      const { container } = render(<Tree activeId="intro" aria-label="Contents" items={items} />)

      expect(container.querySelector('.m4x-tree-root')).toHaveAttribute('data-current-indicator')
    })
  })

  it('calls onNavigate when a link is activated', async () => {
    const user = userEvent.setup()
    const onNavigate = vi.fn()
    render(<Tree aria-label="Contents" items={items} onNavigate={onNavigate} />)

    await user.click(screen.getByRole('link', { name: 'Introduction' }))

    expect(onNavigate).toHaveBeenCalledWith(expect.objectContaining({ id: 'intro' }))
  })

  it('supports action leaves without an href', async () => {
    const user = userEvent.setup()
    const onAction = vi.fn()
    render(
      <Tree
        aria-label="Contents"
        items={[{ id: 'action', label: 'Run action' }]}
        onAction={onAction}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Run action' }))
    expect(onAction).toHaveBeenCalledWith(expect.objectContaining({ id: 'action' }))
  })

  it('moves focus with arrow keys', async () => {
    const user = userEvent.setup()
    render(<Tree aria-label="Contents" items={items} />)

    const intro = screen.getByRole('link', { name: 'Introduction' })
    const components = screen.getByRole('button', { name: 'Components' })
    intro.focus()

    await user.keyboard('{ArrowDown}')
    await waitFor(() => {
      expect(document.activeElement).toBe(components)
    })

    await user.keyboard('{ArrowUp}')
    await waitFor(() => {
      expect(document.activeElement).toBe(intro)
    })

    await user.keyboard('{End}')
    await waitFor(() => {
      expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Installation' }))
    })

    await user.keyboard('{Home}')
    await waitFor(() => {
      expect(document.activeElement).toBe(intro)
    })
  })

  it('expands with ArrowRight and focuses the first child', async () => {
    const user = userEvent.setup()
    render(<Tree aria-label="Contents" items={items} />)

    const components = screen.getByRole('button', { name: 'Components' })
    components.focus()

    await user.keyboard('{ArrowRight}')
    expect(components).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{ArrowRight}')
    await waitFor(() => {
      expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Overview' }))
    })
  })

  it('collapses with ArrowLeft and focuses the parent branch', async () => {
    const user = userEvent.setup()
    render(<Tree aria-label="Contents" defaultExpandedIds={['components']} items={items} />)

    const components = screen.getByRole('button', { name: 'Components' })
    const button = screen.getByRole('link', { name: 'Button' })
    button.focus()

    await user.keyboard('{ArrowLeft}')
    await waitFor(() => {
      expect(document.activeElement).toBe(components)
    })

    await user.keyboard('{ArrowLeft}')
    expect(components).toHaveAttribute('aria-expanded', 'false')
  })

  it('supports typeahead navigation', async () => {
    const user = userEvent.setup()
    render(<Tree aria-label="Contents" items={items} />)

    const intro = screen.getByRole('link', { name: 'Introduction' })
    intro.focus()

    await user.keyboard('i')
    await waitFor(() => {
      expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Installation' }))
    })
  })

  it('skips disabled items in keyboard navigation', () => {
    render(
      <Tree
        aria-label="Contents"
        items={[
          { id: 'one', label: 'One', href: '/one' },
          { id: 'two', label: 'Two', href: '/two', disabled: true },
          { id: 'three', label: 'Three', href: '/three' },
        ]}
      />,
    )

    const disabled = screen.getByText('Two').closest('a')
    expect(disabled).toHaveAttribute('aria-disabled', 'true')
    expect(disabled).toHaveAttribute('tabindex', '-1')
  })

  it('can render inside Sidebar.Tree without a second highlight', () => {
    const { container } = render(
      <Sidebar defaultOpen={false}>
        <Sidebar.Tree aria-label="Contents" items={items} />
      </Sidebar>,
    )

    expect(screen.getByRole('list', { name: 'Contents' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Introduction' })).toBeInTheDocument()
    expect(container.querySelector('.m4x-tree__highlight')).not.toBeInTheDocument()
  })

  it('is exported from the package entry point', () => {
    expect(PublicTree).toBe(Tree)
  })

  it('shows connector lines when asked', () => {
    render(<Tree aria-label="Contents" items={items} showLines />)

    expect(screen.getByRole('list', { name: 'Contents' })).toHaveClass('m4x-tree--lines')
  })

  describe('row actions', () => {
    it('renders actions beside the row and does not activate the row when they are used', async () => {
      const user = userEvent.setup()
      const onAction = vi.fn()
      const onToggle = vi.fn()

      render(
        <Tree
          aria-label="Contents"
          items={[
            {
              id: 'camera',
              label: 'Camera',
              actions: (
                <button aria-label="Toggle Camera" onClick={onToggle} type="button">
                  Eye
                </button>
              ),
            },
          ]}
          onAction={onAction}
        />,
      )

      const row = screen.getByRole('button', { name: 'Camera' })
      const toggle = screen.getByRole('button', { name: 'Toggle Camera' })

      expect(row.contains(toggle)).toBe(false)
      expect(toggle.parentElement).toHaveClass('m4x-tree__actions')

      await user.click(toggle)
      expect(onToggle).toHaveBeenCalledTimes(1)
      expect(onAction).not.toHaveBeenCalled()
    })
  })

  describe('selection', () => {
    const selectableItems: TreeNode[] = [
      { id: 'a', label: 'Alpha' },
      { id: 'b', label: 'Beta' },
      { id: 'c', label: 'Gamma' },
    ]

    it('selects one node at a time by default', async () => {
      const user = userEvent.setup()
      const onSelectionChange = vi.fn()
      render(
        <Tree aria-label="Objects" items={selectableItems} onSelectionChange={onSelectionChange} />,
      )

      const alpha = screen.getByRole('button', { name: 'Alpha' })
      const beta = screen.getByRole('button', { name: 'Beta' })

      await user.click(beta)
      expect(beta).toHaveAttribute('data-selected')
      expect(alpha).not.toHaveAttribute('data-selected')
      expect(onSelectionChange).toHaveBeenLastCalledWith(['b'])

      await user.click(alpha)
      expect(alpha).toHaveAttribute('data-selected')
      expect(beta).not.toHaveAttribute('data-selected')
      expect(onSelectionChange).toHaveBeenLastCalledWith(['a'])
    })

    it('supports controlled selection', () => {
      render(<Tree aria-label="Objects" items={selectableItems} selectedIds={['b']} />)

      expect(screen.getByRole('button', { name: 'Beta' })).toHaveAttribute('data-selected')
      expect(screen.getByRole('button', { name: 'Alpha' })).not.toHaveAttribute('data-selected')
    })

    it('toggles and range-selects in multiple mode', async () => {
      const user = userEvent.setup()
      const onSelectionChange = vi.fn()
      render(
        <Tree
          aria-label="Objects"
          items={selectableItems}
          selectionMode="multiple"
          onSelectionChange={onSelectionChange}
        />,
      )

      const alpha = screen.getByRole('button', { name: 'Alpha' })
      const beta = screen.getByRole('button', { name: 'Beta' })
      const gamma = screen.getByRole('button', { name: 'Gamma' })

      await user.click(alpha)
      await user.keyboard('{Control>}')
      await user.click(gamma)
      await user.keyboard('{/Control}')
      expect(onSelectionChange).toHaveBeenLastCalledWith(['a', 'c'])

      await user.click(alpha)
      await user.keyboard('{Shift>}')
      await user.click(gamma)
      await user.keyboard('{/Shift}')
      expect(onSelectionChange).toHaveBeenLastCalledWith(['a', 'b', 'c'])
      expect(beta).toHaveAttribute('data-selected')
    })

    it('selects the focused node with Space', async () => {
      const user = userEvent.setup()
      const onSelectionChange = vi.fn()
      render(
        <Tree aria-label="Objects" items={selectableItems} onSelectionChange={onSelectionChange} />,
      )

      const beta = screen.getByRole('button', { name: 'Beta' })
      beta.focus()
      await user.keyboard(' ')

      expect(beta).toHaveAttribute('data-selected')
      expect(onSelectionChange).toHaveBeenLastCalledWith(['b'])
    })

    it('does not select a disabled node', async () => {
      const user = userEvent.setup()
      const onSelectionChange = vi.fn()
      render(
        <Tree
          aria-label="Objects"
          items={[{ id: 'a', label: 'Alpha', disabled: true }]}
          onSelectionChange={onSelectionChange}
        />,
      )

      const alpha = screen.getByRole('button', { name: 'Alpha' })
      expect(alpha).toBeDisabled()
      await user.click(alpha)
      expect(onSelectionChange).not.toHaveBeenCalled()
    })
  })

  describe('moving nodes', () => {
    const tree: TreeNode[] = [
      {
        id: 'root',
        label: 'Root',
        children: [
          { id: 'camera', label: 'Camera' },
          {
            id: 'group',
            label: 'Group',
            children: [{ id: 'child', label: 'Child' }],
          },
          { id: 'light', label: 'Light' },
        ],
      },
    ]

    describe('moveTreeNode', () => {
      it('moves a node before or after a sibling', () => {
        const moved = moveTreeNode(tree, {
          activeId: 'camera',
          overId: 'light',
          position: 'after',
        })

        expect(moved[0]?.children?.map((node) => node.id)).toEqual(['group', 'light', 'camera'])
        expect(tree[0]?.children?.map((node) => node.id)).toEqual(['camera', 'group', 'light'])
      })

      it('moves a node inside a branch', () => {
        const moved = moveTreeNode(tree, {
          activeId: 'light',
          overId: 'group',
          position: 'inside',
        })

        expect(moved[0]?.children?.map((node) => node.id)).toEqual(['camera', 'group'])
        expect(moved[0]?.children?.[1]?.children?.map((node) => node.id)).toEqual([
          'child',
          'light',
        ])
      })

      it('ignores invalid and no-op moves', () => {
        expect(moveTreeNode(tree, { activeId: 'group', overId: 'child', position: 'before' })).toBe(
          tree,
        )
        expect(moveTreeNode(tree, { activeId: 'root', overId: 'root', position: 'before' })).toBe(
          tree,
        )
        expect(
          moveTreeNode(tree, { activeId: 'camera', overId: 'group', position: 'before' }),
        ).toBe(tree)
        expect(moveTreeNode(tree, { activeId: 'group', overId: 'child', position: 'inside' })).toBe(
          tree,
        )
      })

      it('moves a node inside a leaf and makes it a branch', () => {
        const moved = moveTreeNode(tree, {
          activeId: 'camera',
          overId: 'light',
          position: 'inside',
        })

        expect(moved[0]?.children?.map((node) => node.id)).toEqual(['group', 'light'])
        expect(moved[0]?.children?.[1]?.children?.map((node) => node.id)).toEqual(['camera'])
        expect(tree[0]?.children?.[0]?.id).toBe('camera')
      })
    })

    it('renders drag feedback and calls onMove when a row is dragged', () => {
      const onMove = vi.fn()
      render(<Tree aria-label="Scene" defaultExpandedIds={['root']} items={tree} onMove={onMove} />)

      const camera = treeRow('Camera')
      const light = treeRow('Light')

      light.getBoundingClientRect = () => ({
        x: 0,
        y: 40,
        top: 40,
        left: 0,
        right: 200,
        bottom: 60,
        width: 200,
        height: 20,
        toJSON: () => ({}),
      })

      fireEvent.pointerDown(camera, { button: 0, clientX: 10, clientY: 10, pointerId: 1 })
      fireEvent.pointerMove(light, { clientX: 10, clientY: 58, pointerId: 1 })

      expect(light).toHaveAttribute('data-drop-position', 'after')
      expect(camera).toHaveAttribute('data-dragging')
      expect(
        Array.from(
          screen
            .getByRole('list', { name: 'Scene' })
            .querySelectorAll<HTMLElement>('[data-tree-row]'),
          (row) => row.dataset.treeId,
        ),
      ).toEqual(['root', 'group', 'child', 'light', 'camera'])
      expect(document.querySelector('.m4x-tree__overlay')).toHaveTextContent('Camera')

      fireEvent.pointerUp(light, { clientX: 10, clientY: 58, pointerId: 1 })
      expect(document.querySelector('.m4x-tree__overlay')).not.toBeInTheDocument()

      expect(onMove).toHaveBeenCalledWith({
        activeId: 'camera',
        overId: 'light',
        position: 'after',
      })
      expect(camera).not.toHaveAttribute('data-dragging')
    })

    it('keeps one indicator on the dragged current row without duplicating it in the overlay', () => {
      const onMove = vi.fn()
      const { container } = render(
        <Tree
          activeId="camera"
          aria-label="Scene"
          defaultExpandedIds={['root']}
          items={tree}
          selectedIds={['camera']}
          onMove={onMove}
        />,
      )

      const camera = treeRow('Camera')
      const light = treeRow('Light')
      light.getBoundingClientRect = () => ({
        x: 0,
        y: 40,
        top: 40,
        left: 0,
        right: 200,
        bottom: 60,
        width: 200,
        height: 20,
        toJSON: () => ({}),
      })

      fireEvent.pointerDown(camera, { button: 0, clientX: 10, clientY: 10, pointerId: 1 })
      fireEvent.pointerMove(light, { clientX: 10, clientY: 50, pointerId: 1 })

      expect(container.querySelectorAll('.m4x-current-rail')).toHaveLength(1)
      expect(document.querySelector('.m4x-drag-overlay [aria-current]')).toBeNull()

      fireEvent.pointerUp(light, { clientX: 10, clientY: 50, pointerId: 1 })
    })

    it('drops a node inside a leaf when dragged over its center', () => {
      const onMove = vi.fn()
      render(<Tree aria-label="Scene" defaultExpandedIds={['root']} items={tree} onMove={onMove} />)

      const camera = treeRow('Camera')
      const light = treeRow('Light')
      light.getBoundingClientRect = () => ({
        x: 0,
        y: 40,
        top: 40,
        left: 0,
        right: 200,
        bottom: 60,
        width: 200,
        height: 20,
        toJSON: () => ({}),
      })

      fireEvent.pointerDown(camera, { button: 0, clientX: 10, clientY: 10, pointerId: 1 })
      fireEvent.pointerMove(light, { clientX: 10, clientY: 50, pointerId: 1 })
      fireEvent.pointerMove(light, { clientX: 10, clientY: 52, pointerId: 1 })

      const target = treeRow('Light')
      expect(target).toHaveAttribute('data-drop-position', 'inside')
      expect(target).toHaveAttribute('aria-expanded', 'true')

      fireEvent.pointerUp(target, { clientX: 10, clientY: 50, pointerId: 1 })
      expect(onMove).toHaveBeenCalledWith({
        activeId: 'camera',
        overId: 'light',
        position: 'inside',
      })
    })

    it('opens a collapsed branch after hovering inside it while dragging', () => {
      vi.useFakeTimers()

      try {
        const onMove = vi.fn()
        render(
          <Tree aria-label="Scene" defaultExpandedIds={['root']} items={tree} onMove={onMove} />,
        )

        const camera = treeRow('Camera')
        const group = treeRow('Group')
        group.getBoundingClientRect = () => ({
          x: 0,
          y: 0,
          top: 0,
          left: 0,
          right: 200,
          bottom: 20,
          width: 200,
          height: 20,
          toJSON: () => ({}),
        })

        fireEvent.pointerDown(camera, { button: 0, clientX: 10, clientY: 100, pointerId: 1 })
        fireEvent.pointerMove(group, { clientX: 10, clientY: 10, pointerId: 1 })

        expect(group).toHaveAttribute('aria-expanded', 'false')
        expect(group).toHaveAttribute('data-drop-position', 'inside')

        act(() => {
          vi.advanceTimersByTime(600)
        })

        expect(group).toHaveAttribute('aria-expanded', 'true')

        fireEvent.pointerUp(group, { clientX: 10, clientY: 10, pointerId: 1 })
        expect(onMove).toHaveBeenCalledWith({
          activeId: 'camera',
          overId: 'group',
          position: 'inside',
        })
      } finally {
        vi.useRealTimers()
      }
    })

    it('renders the drag preview with the tree classes, style, and direction', () => {
      const onMove = vi.fn()
      render(
        <Tree
          aria-label="Scene"
          className="custom-tree"
          defaultExpandedIds={['root']}
          dir="rtl"
          items={tree}
          showLines
          style={{ width: 240 }}
          onMove={onMove}
        />,
      )

      const camera = treeRow('Camera')
      const light = treeRow('Light')
      light.getBoundingClientRect = () => ({
        x: 0,
        y: 40,
        top: 40,
        left: 0,
        right: 200,
        bottom: 60,
        width: 200,
        height: 20,
        toJSON: () => ({}),
      })

      fireEvent.pointerDown(camera, { button: 0, clientX: 10, clientY: 10, pointerId: 1 })
      fireEvent.pointerMove(light, { clientX: 10, clientY: 58, pointerId: 1 })

      const preview = document.querySelector('.m4x-drag-overlay ul.m4x-tree')
      expect(preview).toHaveClass('m4x-tree', 'm4x-tree--lines', 'custom-tree')
      expect(preview).toHaveAttribute('dir', 'rtl')
      expect(preview).toHaveStyle({ width: '240px' })

      fireEvent.pointerUp(light, { clientX: 10, clientY: 58, pointerId: 1 })
    })

    it('does not add connector classes to the preview when lines are off', () => {
      render(
        <Tree
          aria-label="Scene"
          defaultExpandedIds={['root']}
          items={tree}
          onMove={() => undefined}
        />,
      )

      const camera = treeRow('Camera')
      const light = treeRow('Light')
      light.getBoundingClientRect = () => ({
        x: 0,
        y: 40,
        top: 40,
        left: 0,
        right: 200,
        bottom: 60,
        width: 200,
        height: 20,
        toJSON: () => ({}),
      })

      fireEvent.pointerDown(camera, { button: 0, clientX: 10, clientY: 10, pointerId: 1 })
      fireEvent.pointerMove(light, { clientX: 10, clientY: 58, pointerId: 1 })

      const preview = document.querySelector('.m4x-drag-overlay ul.m4x-tree')
      expect(preview).not.toHaveClass('m4x-tree--lines')

      fireEvent.pointerUp(light, { clientX: 10, clientY: 58, pointerId: 1 })
    })

    it('does not start a drag from a row action', () => {
      const onMove = vi.fn()
      render(
        <Tree
          aria-label="Scene"
          defaultExpandedIds={['root']}
          items={[
            {
              id: 'camera',
              label: 'Camera',
              actions: (
                <button aria-label="Toggle Camera" type="button">
                  Eye
                </button>
              ),
            },
            { id: 'light', label: 'Light' },
          ]}
          onMove={onMove}
        />,
      )

      const toggle = screen.getByRole('button', { name: 'Toggle Camera' })
      fireEvent.pointerDown(toggle, { button: 0, clientX: 10, clientY: 10, pointerId: 1 })
      fireEvent.pointerMove(toggle, { clientX: 10, clientY: 30, pointerId: 1 })
      fireEvent.pointerUp(toggle, { clientX: 10, clientY: 30, pointerId: 1 })

      expect(onMove).not.toHaveBeenCalled()
    })

    it('respects canMove', () => {
      const onMove = vi.fn()
      render(
        <Tree
          aria-label="Scene"
          canMove={() => false}
          defaultExpandedIds={['root']}
          items={tree}
          onMove={onMove}
        />,
      )

      const camera = treeRow('Camera')
      const light = treeRow('Light')
      light.getBoundingClientRect = () => ({
        x: 0,
        y: 40,
        top: 40,
        left: 0,
        right: 200,
        bottom: 60,
        width: 200,
        height: 20,
        toJSON: () => ({}),
      })

      fireEvent.pointerDown(camera, { button: 0, clientX: 10, clientY: 10, pointerId: 1 })
      fireEvent.pointerMove(light, { clientX: 10, clientY: 65, pointerId: 1 })
      fireEvent.pointerUp(light, { clientX: 10, clientY: 58, pointerId: 1 })

      expect(light).not.toHaveAttribute('data-drop-position')
      expect(onMove).not.toHaveBeenCalled()
    })

    it('moves nodes with Space, arrows, and Enter, and cancels with Escape', async () => {
      const user = userEvent.setup()
      const onMove = vi.fn()
      render(<Tree aria-label="Scene" defaultExpandedIds={['root']} items={tree} onMove={onMove} />)

      const camera = treeRow('Camera')
      camera.focus()
      await user.keyboard(' ')
      expect(screen.getByRole('status')).toHaveTextContent('Picked up Camera')

      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('status')).toHaveTextContent('after Group')

      await user.keyboard('{ArrowRight}')
      expect(screen.getByRole('status')).toHaveTextContent('inside Group')

      await user.keyboard('{Enter}')
      expect(onMove).toHaveBeenCalledWith({
        activeId: 'camera',
        overId: 'group',
        position: 'inside',
      })
      expect(camera).not.toHaveAttribute('data-dragging')

      await user.keyboard(' ')
      await user.keyboard('{Escape}')
      expect(screen.getByRole('status')).toHaveTextContent('Cancelled moving Camera')
      expect(onMove).toHaveBeenCalledTimes(1)
    })

    it('moves into a leaf with the keyboard and mirrors directions in RTL', async () => {
      const user = userEvent.setup()
      const onMove = vi.fn()
      render(
        <Tree
          aria-label="Scene"
          defaultExpandedIds={['root']}
          dir="rtl"
          items={tree}
          onMove={onMove}
        />,
      )

      const camera = treeRow('Camera')
      camera.focus()
      await user.keyboard(' ')
      await user.keyboard('{ArrowDown}')
      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('status')).toHaveTextContent('after Light')

      await user.keyboard('{ArrowLeft}')
      expect(screen.getByRole('status')).toHaveTextContent('inside Light')

      await user.keyboard('{Enter}')
      expect(onMove).toHaveBeenCalledWith({
        activeId: 'camera',
        overId: 'light',
        position: 'inside',
      })
    })

    it('keeps focus on the picked-up node for keys that are not part of moving', async () => {
      const user = userEvent.setup()
      const onMove = vi.fn()
      render(<Tree aria-label="Scene" defaultExpandedIds={['root']} items={tree} onMove={onMove} />)

      const camera = treeRow('Camera')
      camera.focus()
      await user.keyboard(' ')
      await user.keyboard('{Home}l')

      expect(camera).toHaveFocus()
      expect(screen.getByRole('status')).toHaveTextContent('Picked up Camera')

      await user.keyboard('{Enter}')
      expect(screen.getByRole('status')).toHaveTextContent('Cancelled moving Camera')
      expect(onMove).not.toHaveBeenCalled()
    })

    it('ignores moves into a descendant', async () => {
      const user = userEvent.setup()
      const onMove = vi.fn()
      render(
        <Tree
          aria-label="Scene"
          defaultExpandedIds={['group']}
          items={[{ id: 'group', label: 'Group', children: [{ id: 'child', label: 'Child' }] }]}
          onMove={onMove}
        />,
      )

      const group = treeRow('Group')
      group.focus()
      await user.keyboard(' ')
      await user.keyboard('{ArrowDown}')
      await user.keyboard('{Enter}')

      expect(onMove).not.toHaveBeenCalled()
    })

    it('still allows selection with Space when moving is also enabled', async () => {
      const user = userEvent.setup()
      const onMove = vi.fn()
      const onSelectionChange = vi.fn()
      render(
        <Tree
          aria-label="Scene"
          defaultExpandedIds={['root']}
          items={tree}
          onMove={onMove}
          onSelectionChange={onSelectionChange}
        />,
      )

      const camera = treeRow('Camera')
      camera.focus()
      await user.keyboard(' ')
      expect(onSelectionChange).toHaveBeenLastCalledWith(['camera'])
      expect(onMove).not.toHaveBeenCalled()

      await user.keyboard('{Alt>} {/Alt}')
      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('status')).toHaveTextContent('after Group')
    })
  })

  describe('pointer drag cancellation', () => {
    it('cancels with Escape without calling onMove', () => {
      const onMove = vi.fn()
      const scene: TreeNode[] = [
        { id: 'a', label: 'A' },
        { id: 'b', label: 'B' },
      ]
      render(<Tree aria-label="Scene" items={scene} onMove={onMove} />)

      const a = treeRow('A')
      const b = treeRow('B')
      b.getBoundingClientRect = () => ({
        x: 0,
        y: 40,
        top: 40,
        left: 0,
        right: 200,
        bottom: 60,
        width: 200,
        height: 20,
        toJSON: () => ({}),
      })

      fireEvent.pointerDown(a, { button: 0, clientX: 10, clientY: 10, pointerId: 1 })
      fireEvent.pointerMove(b, { clientX: 10, clientY: 65, pointerId: 1 })
      fireEvent.keyDown(window, { key: 'Escape' })
      fireEvent.pointerUp(b, { clientX: 10, clientY: 65, pointerId: 1 })

      expect(onMove).not.toHaveBeenCalled()
      expect(a).not.toHaveAttribute('data-dragging')
    })
  })
})

describe('Tree current marker', () => {
  it('keeps the same marker when the current row changes, so it can travel', async () => {
    const items = [
      { id: 'one', label: 'One', href: '/one' },
      { id: 'two', label: 'Two', href: '/two' },
    ]
    const { container, rerender } = render(<Tree activeId="one" aria-label="Files" items={items} />)
    const marker = container.querySelector('.m4x-current-rail')

    // Async, so the rail's MutationObserver runs before the assertions.
    await act(async () => {
      rerender(<Tree activeId="two" aria-label="Files" items={items} />)
      await Promise.resolve()
    })

    expect(screen.getByRole('link', { name: 'Two' })).toHaveAttribute('data-current')
    expect(marker).not.toBeNull()
    expect(container.querySelector('.m4x-current-rail')).toBe(marker)
  })
})

describe('Tree branch stagger', () => {
  // A stagger left on would replay whenever the tree is inserted into the page again.
  it('turns the stagger off once the branch has finished moving', () => {
    vi.useFakeTimers()
    const items = [{ id: 'group', label: 'Group', children: [{ id: 'leaf', label: 'Leaf' }] }]
    const { container } = render(<Tree aria-label="Files" items={items} />)
    const branch = () => container.querySelector('.m4x-tree__branch')

    fireEvent.click(screen.getByRole('button', { name: 'Group' }))
    expect(branch()).toHaveAttribute('data-tree-stagger')

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(branch()).not.toHaveAttribute('data-tree-stagger')
    vi.useRealTimers()
  })
})
