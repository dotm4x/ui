import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { DescriptionList } from '../../../source/components/description-list/index.js'

describe('DescriptionList', () => {
  it('renders terms with their details in a native list', () => {
    render(
      <DescriptionList.Root aria-label="Order" divided>
        <DescriptionList.Item>
          <DescriptionList.Term>Total</DescriptionList.Term>
          <DescriptionList.Details>$40</DescriptionList.Details>
        </DescriptionList.Item>
      </DescriptionList.Root>,
    )

    expect(screen.getByRole('term')).toHaveTextContent('Total')
    expect(screen.getByRole('definition')).toHaveTextContent('$40')
    expect(screen.getByRole('term').closest('dl')).toHaveAttribute('data-divided', 'true')
  })

  it('takes columns only when vertical', () => {
    const { container, rerender } = render(<DescriptionList.Root columns={3} />)

    expect(container.firstChild).not.toHaveAttribute('data-columns')

    rerender(<DescriptionList.Root columns={3} orientation="vertical" />)

    expect(container.firstChild).toHaveAttribute('data-columns', '3')
  })
})
