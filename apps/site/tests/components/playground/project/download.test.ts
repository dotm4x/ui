import { expect, it, vi } from 'vitest'

import { downloadCss } from '../../../../source/components/playground/theme/download.ts'

it('saves the stylesheet under its file name and frees the address', () => {
  const create = vi.fn(() => 'blob:theme')
  const revoke = vi.fn()
  Object.assign(URL, { createObjectURL: create, revokeObjectURL: revoke })
  const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
    this: HTMLAnchorElement,
  ) {
    expect(this.download).toBe('ocean.css')
  })

  downloadCss(':root {}', 'ocean.css')

  expect(click).toHaveBeenCalledOnce()
  expect(revoke).toHaveBeenCalledWith('blob:theme')
  click.mockRestore()
})
