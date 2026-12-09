import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Stat } from '../../../../source/components/content/stat/index.js'

describe('Stat', () => {
  it('shows a label, a figure, and its context', () => {
    render(
      <Stat>
        <Stat.Label>Revenue</Stat.Label>
        <Stat.Value>12 days</Stat.Value>
        <Stat.Change locale="en-US" value={0.082}>
          vs last month
        </Stat.Change>
      </Stat>,
    )

    expect(screen.getByText('12 days')).toBeInTheDocument()
    expect(screen.getByText('+8.2%')).toBeInTheDocument()
    expect(screen.getByText('vs last month')).toBeInTheDocument()
  })

  it.each([
    [0.1, 'up', 'good'],
    [-0.1, 'up', 'bad'],
    [-0.1, 'down', 'good'],
    [0, 'down', 'neutral'],
  ] as const)('reads a change of %s where %s is good as %s', (value, goodWhen, tone) => {
    const { container } = render(<Stat.Change goodWhen={goodWhen} value={value} />)

    expect(container.firstChild).toHaveAttribute('data-tone', tone)
  })
})
