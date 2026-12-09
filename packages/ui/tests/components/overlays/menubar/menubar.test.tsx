import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type ReactElement, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Menubar } from '../../../../source/components/overlays/menubar/index.js'

const bar = (onSave: () => void = () => undefined) =>
  render(
    <Menubar aria-label="Editor">
      <Menubar.Menu label="File">
        <Menubar.Item onClick={onSave}>Save</Menubar.Item>
      </Menubar.Menu>
      <Menubar.Menu label="Edit">
        <Menubar.Item>Undo</Menubar.Item>
      </Menubar.Menu>
    </Menubar>,
  )

function View(): ReactElement {
  const [ruler, setRuler] = useState(false)

  return (
    <Menubar aria-label="Editor">
      <Menubar.Menu label="View">
        <Menubar.CheckboxItem checked={ruler} onCheckedChange={setRuler}>
          Ruler
        </Menubar.CheckboxItem>
        <Menubar.Submenu>
          <Menubar.SubmenuTrigger>Zoom</Menubar.SubmenuTrigger>
          <Menubar.SubmenuContent>
            <Menubar.Item>Larger</Menubar.Item>
          </Menubar.SubmenuContent>
        </Menubar.Submenu>
      </Menubar.Menu>
    </Menubar>
  )
}

describe('Menubar', () => {
  it('keeps what is in the popup up to date, and opens submenus', async () => {
    const user = userEvent.setup()
    render(<View />)

    await user.click(screen.getByRole('menuitem', { name: 'View' }))
    await user.click(await screen.findByRole('menuitemcheckbox', { name: 'Ruler' }))
    expect(screen.getByRole('menuitemcheckbox', { name: 'Ruler' })).toBeChecked()

    screen.getByRole('menuitem', { name: 'Zoom' }).focus()
    await user.keyboard('{ArrowRight}')
    expect(await screen.findByRole('menuitem', { name: 'Larger' })).toBeVisible()
  })

  it('opens a menu and runs its item', async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()
    bar(onSave)

    await user.click(screen.getByRole('menuitem', { name: 'File' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Save' }))

    expect(onSave).toHaveBeenCalledOnce()
  })

  it('moves to the menu beside with the arrow keys', async () => {
    const user = userEvent.setup()
    bar()

    screen.getByRole('menuitem', { name: 'File' }).focus()
    await user.keyboard('{ArrowDown}')
    expect(await screen.findByRole('menuitem', { name: 'Save' })).toBeVisible()

    await user.keyboard('{ArrowRight}')
    expect(await screen.findByRole('menuitem', { name: 'Undo' })).toBeVisible()
  })
})
