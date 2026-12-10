import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { ChoiceList } from '../../../../source/components/selection/choice-list/index.js'

describe('ChoiceList', () => {
  it('chooses one row, and moves with the arrows', () => {
    const onValueChange = vi.fn()
    render(
      <ChoiceList aria-label="Delivery" defaultValue="standard" onValueChange={onValueChange}>
        <ChoiceList.Item value="standard">
          <ChoiceList.Title>Standard</ChoiceList.Title>
        </ChoiceList.Item>
        <ChoiceList.Item value="express">
          <ChoiceList.Title>Express</ChoiceList.Title>
        </ChoiceList.Item>
      </ChoiceList>,
    )

    const standard = screen.getByRole('button', { name: 'Standard' })
    const express = screen.getByRole('button', { name: 'Express' })
    expect(standard).toHaveAttribute('aria-pressed', 'true')

    standard.focus()
    fireEvent.keyDown(standard, { key: 'ArrowRight' })
    expect(express).toHaveFocus()

    fireEvent.click(express)
    expect(onValueChange).toHaveBeenCalledWith('express')
    expect(express).toHaveAttribute('aria-pressed', 'true')
  })

  it('marks the chosen row with a check, with another mark, or with none', () => {
    const { container } = render(
      <ChoiceList aria-label="Delivery" defaultValue="a">
        <ChoiceList.Item value="a">Check</ChoiceList.Item>
        <ChoiceList.Item indicator="★" value="b">
          Star
        </ChoiceList.Item>
        <ChoiceList.Item indicator={null} value="c">
          None
        </ChoiceList.Item>
      </ChoiceList>,
    )

    expect(container.querySelectorAll('.m4x-choice-list__check')).toHaveLength(1)
    expect(container.querySelectorAll('.m4x-choice-list__indicator')).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Star' })).toHaveTextContent('★')
  })
})
