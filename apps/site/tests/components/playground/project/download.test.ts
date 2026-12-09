import { expect, it, vi } from 'vitest'

import { download } from '../../../../source/components/playground/project/download.ts'

it('saves the file under its file name and frees the address', () => {
  const create = vi.fn(() => 'blob:theme')
  const revoke = vi.fn()
  Object.assign(URL, { createObjectURL: create, revokeObjectURL: revoke })
  const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
    this: HTMLAnchorElement,
  ) {
    expect(this.download).toBe('ocean.css')
  })

  download(':root {}', 'ocean.css')

  expect(click).toHaveBeenCalledOnce()
  expect(revoke).toHaveBeenCalledWith('blob:theme')
  click.mockRestore()
})
