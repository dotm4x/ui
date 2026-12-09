import { emptyTheme } from '@dotm4x/ui-themes/theme'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'

import { ExportSheet } from '../../../../source/components/playground/project/export-sheet.tsx'
import { ImportDialog } from '../../../../source/components/playground/project/import-dialog.tsx'

afterEach(cleanup)

it('exports the theme, the component, and its styles, each as a file', async () => {
  const user = userEvent.setup()

  render(
    <ExportSheet
      code="export default () => null"
      css=".screen {}"
      theme={emptyTheme}
      onChange={vi.fn()}
    />,
  )
  await user.click(screen.getByRole('button', { name: 'Export' }))

  expect(await screen.findByText('custom.css')).toBeInTheDocument()

  await user.click(screen.getByRole('tab', { name: 'Code' }))

  expect(await screen.findByText('App.tsx', { selector: '[class*=title]' })).toBeInTheDocument()
})

it('brings in code or styles to replace the ones written', async () => {
  const user = userEvent.setup()
  const [onCode, onStyles, onTheme] = [vi.fn(), vi.fn(), vi.fn()]

  render(<ImportDialog onCode={onCode} onStyles={onStyles} onTheme={onTheme} />)
  await user.click(screen.getByRole('button', { name: 'Import' }))
  await user.click(await screen.findByRole('tab', { name: 'Code' }))
  await user.type(screen.getByRole('textbox', { name: 'Code' }), 'x')
  await user.click(screen.getByRole('button', { name: 'Import' }))

  expect(onCode).toHaveBeenCalledWith('x')
  expect(onStyles).not.toHaveBeenCalled()
  expect(onTheme).not.toHaveBeenCalled()
})
