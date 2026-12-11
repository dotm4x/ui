import { render, screen, waitFor } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  ScrollArea as PublicScrollArea,
  ScrollArea,
} from '../../../../source/components/content/scroll-area/index.js'
import {
  depthAt,
  itemsOf,
} from '../../../../source/components/content/scroll-area/use-scroll-blur.js'

function mockOverflow({
  scrollHeight,
  clientHeight,
  scrollWidth,
  clientWidth,
}: {
  scrollHeight: number
  clientHeight: number
  scrollWidth: number
  clientWidth: number
}): void {
  vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(scrollHeight)
  vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(clientHeight)
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(scrollWidth)
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(clientWidth)
}

function getRoot(container: HTMLElement): HTMLElement {
  const root = container.firstElementChild

  if (!(root instanceof HTMLElement)) {
    throw new Error('Expected ScrollArea to render a root element')
  }

  return root
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('ScrollArea', () => {
  describe('rendering', () => {
    it('renders children inside the viewport by default', () => {
      render(
        <ScrollArea aria-label="Messages">
          <p>First message</p>
        </ScrollArea>,
      )
      const viewport = screen.getByLabelText('Messages')
      expect(viewport).toContainElement(screen.getByText('First message'))
    })

    it('applies className and style to the root and other attributes to the viewport', () => {
      const { container } = render(
        <ScrollArea
          className="custom-root"
          style={{ height: 120 }}
          id="notes"
          aria-label="Notes"
          data-testid="notes-viewport"
        >
          Content
        </ScrollArea>,
      )
      const root = getRoot(container)
      expect(root).toHaveClass('m4x-scroll-area', 'custom-root')
      expect(root.style.height).toBe('120px')
      expect(root).not.toHaveAttribute('id')

      const viewport = screen.getByTestId('notes-viewport')
      expect(viewport).toHaveClass('m4x-scroll-area__viewport')
      expect(viewport).toHaveAttribute('id', 'notes')
      expect(viewport).toHaveAttribute('aria-label', 'Notes')
    })

    it('forwards the ref to the scrollable viewport element', () => {
      const ref = createRef<HTMLDivElement>()
      render(<ScrollArea ref={ref}>Content</ScrollArea>)
      expect(ref.current).toBeInstanceOf(HTMLDivElement)
      expect(ref.current).toHaveClass('m4x-scroll-area__viewport')
    })

    it('is exported from the package entry point', () => {
      expect(PublicScrollArea).toBe(ScrollArea)
    })
  })

  describe('orientation', () => {
    it('clips horizontal overflow for a vertical scroll area', () => {
      render(<ScrollArea aria-label="Vertical">Content</ScrollArea>)
      const viewport = screen.getByLabelText('Vertical')
      expect(viewport.style.overflowX).toBe('hidden')
      expect(viewport.style.overflowY).not.toBe('hidden')
    })

    it('clips vertical overflow for a horizontal scroll area', () => {
      render(
        <ScrollArea aria-label="Horizontal" orientation="horizontal">
          Content
        </ScrollArea>,
      )
      const viewport = screen.getByLabelText('Horizontal')
      expect(viewport.style.overflowY).toBe('hidden')
      expect(viewport.style.overflowX).not.toBe('hidden')
    })

    it('constrains the content to the viewport width for a vertical scroll area', () => {
      const { container } = render(<ScrollArea aria-label="Vertical">Content</ScrollArea>)
      const content = container.querySelector('.m4x-scroll-area__content')
      expect(content).toHaveClass('m4x-scroll-area__content--vertical')
      expect(content).toHaveStyle({ minWidth: '100%' })
    })

    it('does not constrain the content width when horizontal scrolling is enabled', () => {
      const { container } = render(
        <ScrollArea aria-label="Horizontal" orientation="horizontal">
          Content
        </ScrollArea>,
      )
      const content = container.querySelector('.m4x-scroll-area__content')
      expect(content).not.toHaveClass('m4x-scroll-area__content--vertical')
      expect(content).not.toHaveStyle({ minWidth: '100%' })
    })

    it('does not clip either axis when both directions scroll', () => {
      render(
        <ScrollArea aria-label="Both" orientation="both">
          Content
        </ScrollArea>,
      )
      const viewport = screen.getByLabelText('Both')
      expect(viewport.style.overflowX).not.toBe('hidden')
      expect(viewport.style.overflowY).not.toBe('hidden')
    })
  })

  describe('scrollbars', () => {
    it('hides both scrollbar orientations by default, even when content overflows', () => {
      mockOverflow({
        scrollHeight: 500,
        clientHeight: 200,
        scrollWidth: 500,
        clientWidth: 200,
      })

      const { container } = render(<ScrollArea orientation="both">Content</ScrollArea>)

      expect(container.querySelector('.m4x-scroll-area__scrollbar')).toBeNull()
    })

    it.each([
      ['vertical', 'vertical'],
      ['horizontal', 'horizontal'],
    ] as const)(
      'renders only the %s scrollbar when that axis overflows',
      async (scrollbar, expectedOrientation) => {
        mockOverflow({
          scrollHeight: 500,
          clientHeight: 200,
          scrollWidth: 500,
          clientWidth: 200,
        })

        const { container } = render(
          <ScrollArea orientation="both" scrollbar={scrollbar}>
            Content
          </ScrollArea>,
        )

        await waitFor(() => {
          expect(
            container.querySelector(`.m4x-scroll-area__scrollbar--${expectedOrientation}`),
          ).not.toBeNull()
        })
        expect(
          container.querySelector(
            `.m4x-scroll-area__scrollbar--${expectedOrientation === 'vertical' ? 'horizontal' : 'vertical'}`,
          ),
        ).toBeNull()
      },
    )

    it('renders both scrollbars and their corner when both axes overflow', async () => {
      mockOverflow({
        scrollHeight: 500,
        clientHeight: 200,
        scrollWidth: 500,
        clientWidth: 200,
      })

      const { container } = render(
        <ScrollArea orientation="both" scrollbar="both">
          Content
        </ScrollArea>,
      )

      await waitFor(() => {
        expect(container.querySelectorAll('.m4x-scroll-area__scrollbar')).toHaveLength(2)
        expect(container.querySelector('.m4x-scroll-area__corner')).not.toBeNull()
      })
    })

    it('does not render a scrollbar when its orientation has no overflow', async () => {
      mockOverflow({
        scrollHeight: 200,
        clientHeight: 200,
        scrollWidth: 200,
        clientWidth: 200,
      })

      const { container } = render(
        <ScrollArea orientation="both" scrollbar="both">
          Content
        </ScrollArea>,
      )

      await waitFor(() => {
        expect(container.querySelector('.m4x-scroll-area__scrollbar')).toBeNull()
      })
    })

    it('does not render a scrollbar for an axis that is not scrollable', async () => {
      mockOverflow({
        scrollHeight: 500,
        clientHeight: 200,
        scrollWidth: 500,
        clientWidth: 200,
      })

      const { container } = render(
        <ScrollArea orientation="horizontal" scrollbar="vertical">
          Content
        </ScrollArea>,
      )

      await waitFor(() => {
        expect(container.querySelector('.m4x-scroll-area__scrollbar')).toBeNull()
      })
    })

    it('keeps legacy visibility values working', async () => {
      mockOverflow({
        scrollHeight: 500,
        clientHeight: 200,
        scrollWidth: 500,
        clientWidth: 200,
      })

      const { container, rerender } = render(
        <ScrollArea orientation="both" scrollbar="both">
          Content
        </ScrollArea>,
      )

      await waitFor(() => {
        expect(container.querySelectorAll('.m4x-scroll-area__scrollbar')).toHaveLength(2)
      })

      rerender(
        <ScrollArea orientation="both" scrollbar="auto">
          Content
        </ScrollArea>,
      )

      expect(getRoot(container)).toHaveClass('m4x-scroll-area--auto-scrollbar')

      rerender(
        <ScrollArea orientation="both" scrollbar="none">
          Content
        </ScrollArea>,
      )

      expect(container.querySelector('.m4x-scroll-area__scrollbar')).toBeNull()
    })

    it('keeps viewport focus and programmatic scrolling available when bars are hidden', () => {
      render(
        <ScrollArea aria-label="Scrollable content" tabIndex={0}>
          Content
        </ScrollArea>,
      )

      const viewport = screen.getByLabelText('Scrollable content')
      expect(viewport).toHaveClass('base-ui-disable-scrollbar')
      expect(viewport).toHaveAttribute('tabindex', '0')
      viewport.scrollTop = 40
      viewport.scrollLeft = 20
      expect(viewport.scrollTop).toBe(40)
      expect(viewport.scrollLeft).toBe(20)
    })
  })

  describe('fade edges', () => {
    it('does not apply the fade class by default', () => {
      const { container } = render(<ScrollArea>Content</ScrollArea>)
      expect(getRoot(container)).not.toHaveClass('m4x-scroll-area--fade')
    })

    it('applies the fade class when the fade edge effect is enabled', () => {
      const { container } = render(<ScrollArea edgeEffect="fade">Content</ScrollArea>)
      expect(getRoot(container)).toHaveClass('m4x-scroll-area--fade')
    })

    it('sets the edge size as a custom property on the root', () => {
      const { container } = render(
        <ScrollArea edgeEffect="fade" edgeEffectSize="2rem">
          Content
        </ScrollArea>,
      )
      expect(getRoot(container).style.getPropertyValue('--_scroll-area-edge-size')).toBe('2rem')
    })

    it('keeps a custom style alongside the edge size variable', () => {
      const { container } = render(
        <ScrollArea edgeEffect="fade" edgeEffectSize="16px" style={{ maxHeight: 200 }}>
          Content
        </ScrollArea>,
      )
      const root = getRoot(container)
      expect(root.style.maxHeight).toBe('200px')
      expect(root.style.getPropertyValue('--_scroll-area-edge-size')).toBe('16px')
    })
  })

  describe('edge effects', () => {
    it('applies no edge effect by default', () => {
      const { container } = render(<ScrollArea>Content</ScrollArea>)
      const root = getRoot(container)
      expect(root).not.toHaveClass('m4x-scroll-area--fade')
      expect(root).not.toHaveClass('m4x-scroll-area--blur')
    })

    it('marks the root for the fade or the blur', () => {
      const { container } = render(<ScrollArea edgeEffect="blur">Content</ScrollArea>)
      expect(getRoot(container)).toHaveClass('m4x-scroll-area--blur')
    })

    it('loses more of an item the closer it is to an edge with content past it', () => {
      // At the start nothing is hidden before, so only the far edge takes.
      expect(depthAt(0, 400, 0, 600, 40)).toBe(0)
      expect(depthAt(400, 400, 0, 600, 40)).toBe(1)
      expect(depthAt(200, 400, 300, 600, 40)).toBe(0)
      expect(depthAt(35, 400, 300, 600, 40)).toBeCloseTo(0.5)
      expect(depthAt(0, 400, 0, 0, 40)).toBe(0)
    })

    it('sets the edge size from edgeEffectSize', () => {
      const { container } = render(
        <ScrollArea edgeEffect="blur" edgeEffectSize="2rem">
          Content
        </ScrollArea>,
      )
      expect(getRoot(container).style.getPropertyValue('--_scroll-area-edge-size')).toBe('2rem')
    })

    it('keeps a custom style alongside the edge size variable', () => {
      const { container } = render(
        <ScrollArea edgeEffect="blur" edgeEffectSize="16px" style={{ maxHeight: 200 }}>
          Content
        </ScrollArea>,
      )
      const root = getRoot(container)
      expect(root.style.maxHeight).toBe('200px')
      expect(root.style.getPropertyValue('--_scroll-area-edge-size')).toBe('16px')
    })

    it('marks the overflowing edge for blur so the mask follows overflow', async () => {
      mockOverflow({
        scrollHeight: 500,
        clientHeight: 200,
        scrollWidth: 100,
        clientWidth: 100,
      })
      const { container } = render(<ScrollArea edgeEffect="blur">Content</ScrollArea>)
      const root = getRoot(container)
      await waitFor(() => expect(root).toHaveAttribute('data-overflow-y-end'))
      expect(root).not.toHaveAttribute('data-overflow-y-start')
    })

    it('does not mark an edge when content fits the viewport', () => {
      mockOverflow({
        scrollHeight: 100,
        clientHeight: 100,
        scrollWidth: 100,
        clientWidth: 100,
      })
      const { container } = render(<ScrollArea edgeEffect="blur">Content</ScrollArea>)
      const root = getRoot(container)
      expect(root).not.toHaveAttribute('data-overflow-y-end')
      expect(root).not.toHaveAttribute('data-overflow-y-start')
    })
  })

  describe('overflow state', () => {
    it('reports no overflow when content fits the viewport', () => {
      mockOverflow({
        scrollHeight: 100,
        clientHeight: 100,
        scrollWidth: 100,
        clientWidth: 100,
      })
      const { container } = render(<ScrollArea edgeEffect="fade">Content</ScrollArea>)
      const root = getRoot(container)
      expect(root).not.toHaveAttribute('data-has-overflow-y')
      expect(root).not.toHaveAttribute('data-overflow-y-end')
    })

    it('reports vertical overflow at the end when content extends below the viewport', async () => {
      mockOverflow({
        scrollHeight: 500,
        clientHeight: 200,
        scrollWidth: 100,
        clientWidth: 100,
      })
      const { container } = render(<ScrollArea edgeEffect="fade">Content</ScrollArea>)
      const root = getRoot(container)
      await waitFor(() => expect(root).toHaveAttribute('data-has-overflow-y'))
      expect(root).toHaveAttribute('data-overflow-y-end')
      expect(root).not.toHaveAttribute('data-overflow-y-start')
    })

    it('keeps overflow detection when no scrollbar orientation is requested', async () => {
      mockOverflow({
        scrollHeight: 500,
        clientHeight: 200,
        scrollWidth: 500,
        clientWidth: 200,
      })
      const { container } = render(<ScrollArea orientation="both">Content</ScrollArea>)

      const root = getRoot(container)
      await waitFor(() => {
        expect(root).toHaveAttribute('data-has-overflow-y')
        expect(root).toHaveAttribute('data-has-overflow-x')
      })
      expect(
        container.querySelector(
          '.m4x-scroll-area__scrollbar, .m4x-scroll-area__thumb, .m4x-scroll-area__corner',
        ),
      ).toBeNull()
    })
  })

  describe('native attributes', () => {
    it('forwards event handlers to the viewport', () => {
      const onScroll = vi.fn()
      render(
        <ScrollArea aria-label="Feed" onScroll={onScroll}>
          Content
        </ScrollArea>,
      )
      screen.getByLabelText('Feed').dispatchEvent(new Event('scroll', { bubbles: false }))
      expect(onScroll).toHaveBeenCalledTimes(1)
    })

    it('lets a consumer make the viewport focusable with tabIndex', () => {
      render(
        <ScrollArea aria-label="Focusable" tabIndex={0}>
          Content
        </ScrollArea>,
      )
      expect(screen.getByLabelText('Focusable')).toHaveAttribute('tabindex', '0')
    })
  })
})

describe('scroll chaining', () => {
  it('holds only the axes it scrolls, so the page still scrolls over it', () => {
    render(
      <ScrollArea orientation="horizontal" data-testid="viewport">
        Content
      </ScrollArea>,
    )

    expect(screen.getByTestId('viewport').style.overscrollBehaviorY).toBe('auto')
    expect(screen.getByTestId('viewport').style.overscrollBehaviorX).toBe('')
  })
})

describe('what ScrollArea blurs', () => {
  // jsdom lays nothing out, so each element is given where it would be.
  function place(element: Element | null, top: number, height: number) {
    Object.defineProperty(element, 'offsetTop', { value: top })
    Object.defineProperty(element, 'offsetHeight', { value: height })
  }

  it('splits a tall group into its rows, and leaves a row whole', () => {
    const viewport = document.createElement('div')
    viewport.innerHTML =
      '<div><section><h3></h3><ul><li><b></b><i></i></li><li></li></ul></section><p></p></div>'
    const find = (selector: string) => viewport.querySelector(selector)
    const [first, second] = viewport.querySelectorAll('li')
    place(find('section'), 0, 120)
    place(find('h3'), 0, 20)
    place(find('ul'), 20, 100)
    place(first ?? null, 20, 50)
    place(second ?? null, 70, 50)
    place(find('b'), 20, 50)
    place(find('i'), 20, 50)

    expect(itemsOf(viewport, 40)).toEqual([find('h3'), first, second, find('p')])
  })
})
