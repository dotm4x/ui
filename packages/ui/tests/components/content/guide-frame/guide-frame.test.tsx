import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { GuideFrame } from '../../../../source/components/content/guide-frame/index.js'

const count = (container: HTMLElement, part: string): number =>
  container.querySelectorAll(`.m4x-guide-frame__${part}`).length

describe('GuideFrame', () => {
  it('puts one block between two lines each way, with a mark at each corner', () => {
    const { container } = render(<GuideFrame>Content</GuideFrame>)

    expect(container).toHaveTextContent('Content')
    expect(count(container, 'line')).toBe(4)
    expect(count(container, 'mark')).toBe(4)
  })

  it('shares lines between the cells of a grid', () => {
    const { container } = render(
      <GuideFrame columns={3}>
        {[1, 2, 3, 4].map((cell) => (
          <GuideFrame.Cell key={cell}>{cell}</GuideFrame.Cell>
        ))}
      </GuideFrame>,
    )

    // Four lines down for three columns, three across for two rows.
    expect(count(container, 'line')).toBe(7)
    expect(count(container, 'mark')).toBe(12)
  })

  it('can go without marks', () => {
    const { container } = render(<GuideFrame markers="none">Content</GuideFrame>)

    expect(count(container, 'mark')).toBe(0)
  })
})
