import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Paragraph } from '../../../../source/components/text/paragraph/index.js'

describe('Paragraph', () => {
  it('renders a paragraph with the tone given', () => {
    render(<Paragraph tone="muted">Words</Paragraph>)

    expect(screen.getByText('Words').tagName).toBe('P')
    expect(screen.getByText('Words')).toHaveClass('m4x-paragraph', 'm4x-tone-muted')
  })
})
