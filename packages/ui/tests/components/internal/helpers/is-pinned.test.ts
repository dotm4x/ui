import { afterEach, describe, expect, it } from 'vitest'

import { isPinned } from '../../../../source/components/internal/helpers/is-pinned.js'

afterEach(() => {
  document.body.replaceChildren()
})

describe('isPinned', () => {
  it.each(['fixed', 'sticky'])('is true inside a %s container', (position) => {
    document.body.innerHTML = `<header style="position: ${position}"><button>Menu</button></header>`

    expect(isPinned(document.querySelector('button'))).toBe(true)
  })

  it('is false for what scrolls with the page', () => {
    document.body.innerHTML = '<main><button>Menu</button></main>'

    expect(isPinned(document.querySelector('button'))).toBe(false)
    expect(isPinned(null)).toBe(false)
  })
})
