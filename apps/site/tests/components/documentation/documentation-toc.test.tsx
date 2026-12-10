import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { DocumentationToc } from '#/components/documentation/documentation-toc.tsx'

describe('DocumentationToc', () => {
  it('keeps its column on a page with no sections', () => {
    const { container } = render(<DocumentationToc headings={[]} />)

    expect(container.querySelector('.documentation-toc')).toHaveAttribute('aria-hidden', 'true')
  })
})
