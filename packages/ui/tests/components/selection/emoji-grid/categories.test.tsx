import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, type ReactElement, type RefObject } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Categories } from '../../../../source/components/selection/emoji-grid/categories.js'

/** The markup that the list of Frimousse makes for its categories. */
function Example({
  disabled = false,
  names,
  viewportRef,
}: {
  names: readonly string[]
  viewportRef: RefObject<HTMLDivElement | null>
  disabled?: boolean
}): ReactElement {
  return (
    <>
      <Categories disabled={disabled} label="Categories" viewportRef={viewportRef} />
      <div ref={viewportRef}>
        <div {...{ 'frimousse-list-sizer': '' }}>
          {names.map((name) => (
            <div key={name} {...{ 'frimousse-category': '' }}>
              <div {...{ 'frimousse-category-header': '' }}>{name}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

describe('Categories', () => {
  it('has a tab for each category, and scrolls to the one pressed', async () => {
    const viewportRef = createRef<HTMLDivElement>()
    const user = userEvent.setup()
    render(<Example names={['Smileys', 'People']} viewportRef={viewportRef} />)
    const scrollTo = vi.fn()
    Object.assign(viewportRef.current ?? {}, { scrollTo })

    const people = await screen.findByRole('button', { name: 'People' })
    await user.click(people)

    expect(scrollTo).toHaveBeenCalledWith({ behavior: 'smooth', top: 0 })
    expect(people.getAttribute('aria-current')).toBe('true')
  })

  it('keeps its tabs, still, while a search leaves only some categories', async () => {
    const viewportRef = createRef<HTMLDivElement>()
    const { rerender } = render(<Example names={['Smileys', 'People']} viewportRef={viewportRef} />)
    await screen.findByRole('button', { name: 'People' })

    rerender(<Example disabled names={['People']} viewportRef={viewportRef} />)

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Smileys' }).hasAttribute('data-disabled')).toBe(
        true,
      )
    })
    expect(screen.getAllByRole('button')).toHaveLength(2)
  })
})
