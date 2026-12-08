import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import * as illustrations from '../../../source/components/illustrations/index.js'

const { Blueprint, Illustration } = illustrations
const drawings = Object.entries(illustrations).filter(([name]) => name.endsWith('Drawing'))

afterEach(() => {
  cleanup()
})

describe('Blueprint', () => {
  it('writes the length a dimension measures, unless it is given a label', () => {
    render(
      <Blueprint width={8} height={4}>
        <Blueprint.Dimension from={[0, 0]} to={[8, 0]} />
        <Blueprint.Dimension from={[0, 0]} to={[3, 4]} />
        <Blueprint.Dimension from={[0, 0]} to={[2, 0]} label="gap" />
      </Blueprint>,
    )

    expect(screen.getByText('8u')).toBeTruthy()
    expect(screen.getByText('5u')).toBeTruthy()
    expect(screen.getByText('gap')).toBeTruthy()
  })

  it('is hidden from assistive technology until it has a name', () => {
    const { container, rerender } = render(<Blueprint width={1} height={1} />)

    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true')

    rerender(<Blueprint width={1} height={1} aria-label="A square" />)

    expect(screen.getByRole('img', { name: 'A square' })).toBeTruthy()
  })
})

describe('drawings', () => {
  it('are all exported', () => {
    expect(drawings).toHaveLength(16)
  })

  it.each(drawings as [string, typeof illustrations.BuildingDrawing][])(
    '%s draws without a broken number',
    (_name, Drawing) => {
      const { container } = render(<Drawing animate={false} />)

      expect(container.innerHTML).not.toMatch(/NaN|undefined/)
    },
  )
})

describe('Illustration', () => {
  it('frames any drawing and names the state with a heading', () => {
    render(
      <Illustration>
        <Illustration.Media>
          <Blueprint width={1} height={1} aria-label="Plan" />
        </Illustration.Media>
        <Illustration.Title as="h1">Coming soon</Illustration.Title>
        <Illustration.Description>In the next release.</Illustration.Description>
        <Illustration.Actions>
          <button type="button">Tell me</button>
        </Illustration.Actions>
      </Illustration>,
    )

    expect(screen.getByRole('img', { name: 'Plan' })).toBeTruthy()
    expect(screen.getByRole('heading', { level: 1, name: 'Coming soon' })).toBeTruthy()
    expect(screen.getByText('In the next release.')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Tell me' })).toBeTruthy()
  })
})
