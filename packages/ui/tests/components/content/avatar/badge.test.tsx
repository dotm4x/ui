import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Avatar } from '../../../../source/components/content/avatar/index.js'

describe('Avatar.Badge', () => {
  it('sits on the avatar, which stops clipping for it', () => {
    const { container } = render(
      <Avatar>
        <Avatar.Fallback>AB</Avatar.Fallback>
        <Avatar.Badge dot aria-label="Online" variant="success" />
      </Avatar>,
    )

    expect(screen.getByRole('img', { name: 'Online' })).toHaveClass('m4x-avatar__badge')
    expect(container.firstChild).toHaveClass('m4x-avatar--badged')
  })
})
