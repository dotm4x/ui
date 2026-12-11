import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { assertDefined } from '../../../../source/components/internal/helpers/assert-defined.js'
import {
  TableOfContents as PublicTableOfContents,
  TableOfContents,
} from '../../../../source/components/navigation/table-of-contents/index.js'

/** Puts a section so far down the screen, and tells the page it moved. */
function place(id: string, top: number): void {
  const section = assertDefined(document.getElementById(id))

  vi.spyOn(section, 'getBoundingClientRect').mockReturnValue({ top } as DOMRect)
  act(() => {
    window.dispatchEvent(new Event('scroll'))
  })
}

function renderTableOfContents() {
  return render(
    <>
      <section id="overview">Overview section</section>
      <section id="installation">Installation section</section>
      <TableOfContents>
        <TableOfContents.Header>On this page</TableOfContents.Header>
        <TableOfContents.List>
          <TableOfContents.Item href="#overview" label="Overview" />
          <TableOfContents.Item href="#installation" label="Installation">
            <TableOfContents.List>
              <TableOfContents.Item href="#overview" label="Overview details" />
            </TableOfContents.List>
          </TableOfContents.Item>
        </TableOfContents.List>
      </TableOfContents>
    </>,
  )
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('TableOfContents', () => {
  it('exports composable parts and renders nested anchor navigation', () => {
    expect(PublicTableOfContents).toBe(TableOfContents)

    renderTableOfContents()

    expect(screen.getByRole('navigation', { name: 'On this page' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'On this page' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute('href', '#overview')
    expect(screen.getByRole('link', { name: 'Overview details' })).toBeVisible()
  })

  it('marks the last section to pass the reading line, however far one scroll jumps', () => {
    renderTableOfContents()
    const overview = screen.getByRole('link', { name: 'Overview' })
    const installation = screen.getByRole('link', { name: 'Installation' })

    place('overview', 10)
    place('installation', window.innerHeight)
    expect(overview).toHaveAttribute('aria-current', 'location')

    // Both sections end up above the screen, as after a fast scroll.
    place('overview', -2000)
    place('installation', -900)
    expect(installation).toHaveAttribute('aria-current', 'location')
    expect(overview).not.toHaveAttribute('aria-current')
  })

  it('resolves percent-encoded fragment links to their section IDs', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <>
        <section id="api reference">API reference section</section>
        <TableOfContents>
          <TableOfContents.List>
            <TableOfContents.Item href="#api%20reference" label="API reference" />
          </TableOfContents.List>
        </TableOfContents>
      </>,
    )
    const section = container.querySelector<HTMLElement>('[id="api reference"]')
    const scrollTo = vi.fn()
    const originalScrollTo: unknown = Reflect.get(window, 'scrollTo')
    window.scrollTo = scrollTo

    if (!section) {
      throw new Error('API reference section was not rendered.')
    }

    await user.click(screen.getByRole('link', { name: 'API reference' }))

    expect(window.location.hash).toBe('#api%20reference')
    expect(scrollTo).toHaveBeenCalled()

    Reflect.set(window, 'scrollTo', originalScrollTo)
  })

  it('smoothly scrolls to the anchor and updates the URL when activated', async () => {
    const user = userEvent.setup()
    const { container } = renderTableOfContents()
    const overview = container.querySelector<HTMLElement>('#overview')
    const scrollTo = vi.fn()
    const originalScrollTo: unknown = Reflect.get(window, 'scrollTo')
    window.scrollTo = scrollTo

    if (!overview) {
      throw new Error('Overview section was not rendered.')
    }

    await user.click(screen.getByRole('link', { name: 'Overview' }))

    expect(window.location.hash).toBe('#overview')
    expect(scrollTo).toHaveBeenCalled()

    Reflect.set(window, 'scrollTo', originalScrollTo)
  })

  it('covers the next section too while the page is between the two', () => {
    renderTableOfContents()
    const next = screen.getByRole('link', { name: 'Installation' })

    vi.spyOn(next, 'getBoundingClientRect').mockReturnValue({ top: 30, bottom: 60 } as DOMRect)
    place('overview', 10)
    place('installation', window.innerHeight * 0.4)
    expect(next).toHaveAttribute('data-covered')

    place('installation', window.innerHeight * 0.9)
    expect(next).not.toHaveAttribute('data-covered')
  })

  it('highlights the link the keyboard is on', async () => {
    const user = userEvent.setup()
    renderTableOfContents()
    const link = screen.getByRole('link', { name: 'Overview' })

    await user.tab()
    expect(link).toHaveFocus()
    expect(link).toHaveAttribute('data-highlighted')

    await user.tab()
    expect(link).not.toHaveAttribute('data-highlighted')
  })
})
