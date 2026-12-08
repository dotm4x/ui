import { readFileSync } from 'node:fs'
import path from 'node:path'

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Item } from '../../../../source/components/content/item/index.js'

describe('Item', () => {
  it('composes its parts in a row', () => {
    render(
      <Item.Group data-testid="group">
        <Item variant="outline" size="small">
          <Item.Media>M</Item.Media>
          <Item.Content>
            <Item.Title>Ada</Item.Title>
            <Item.Description>Engineer</Item.Description>
          </Item.Content>
          <Item.Actions>
            <button type="button">Invite</button>
          </Item.Actions>
        </Item>
      </Item.Group>,
    )

    expect(screen.getByTestId('group').firstChild).toHaveClass(
      'm4x-item',
      'm4x-item--outline',
      'm4x-item--small',
    )
    expect(screen.getByRole('button', { name: 'Invite' })).toBeInTheDocument()
  })

  it('squares the corners on both sides of the line between plain items', () => {
    const styles = readFileSync(
      path.join(import.meta.dirname, '../../../../source/components/content/item/item.css'),
      'utf8',
    )

    expect(styles).toMatch(/:has\(\+ \.m4x-item--plain\)\s*\{\s*border-end-start-radius: 0;/)
    expect(styles).toMatch(/\+ \.m4x-item--plain\s*\{[^}]*border-start-start-radius: 0;/)
  })

  it('renders a link that keeps the item look and the ref', () => {
    let element: HTMLElement | null = null
    render(
      <Item
        ref={(node) => {
          element = node
        }}
        render={<a href="/ada">Profile</a>}
      />,
    )

    const link = screen.getByRole('link', { name: 'Profile' })

    expect(link).toHaveClass('m4x-item', 'm4x-item--plain')
    expect(link).toHaveAttribute('href', '/ada')
    expect(element).toBe(link)
  })
})
