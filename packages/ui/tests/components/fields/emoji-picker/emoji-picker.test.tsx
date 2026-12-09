import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { beforeAll, describe, expect, it, vi } from 'vitest'

import { EmojiPicker } from '../../../../source/components/fields/emoji-picker/index.js'
import type { EmojiResolver } from '../../../../source/components/selection/emoji-grid/index.js'

const resolveEmojiData: EmojiResolver = () => ({
  categories: [],
  emojis: [],
  locale: 'en',
  skinTones: {
    dark: 'dark',
    light: 'light',
    medium: 'medium',
    'medium-dark': 'medium-dark',
    'medium-light': 'medium-light',
  },
})

const shared = { emojiVersion: 15, recentEmojis: ['🎉'], resolveEmojiData }

describe('EmojiPicker', () => {
  beforeAll(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        public observe: () => void = vi.fn()
        public unobserve: () => void = vi.fn()
        public disconnect: () => void = vi.fn()
      },
    )
  })

  it('opens the panel, keeps the chosen emoji, and closes', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const ref = createRef<HTMLButtonElement>()
    render(<EmojiPicker {...shared} ref={ref} onValueChange={onValueChange} />)
    const trigger = screen.getByRole('button', { name: 'Choose an emoji' })
    expect(ref.current).toBe(trigger)

    await user.click(trigger)
    await user.click(await screen.findByRole('button', { name: '🎉' }))

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('🎉')
    expect(trigger.getAttribute('aria-label')).toBe('Choose an emoji: 🎉')
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
  })

  it('shows a controlled value', async () => {
    const user = userEvent.setup()
    render(<EmojiPicker {...shared} placeholder="Reaction" value="🔥" />)
    const trigger = screen.getByRole('button', { name: 'Reaction: 🔥' })

    await user.click(trigger)
    await user.click(await screen.findByRole('button', { name: '🎉' }))

    expect(trigger.textContent).toBe('🔥')
  })

  it('remembers the skin tone while closed', async () => {
    const user = userEvent.setup()
    render(<EmojiPicker {...shared} />)
    const trigger = screen.getByRole('button', { name: 'Choose an emoji' })

    await user.click(trigger)
    await user.click(await screen.findByRole('button', { name: 'Skin tone: Default' }))
    await user.click(await screen.findByRole('button', { name: 'Dark' }))
    await user.click(await screen.findByRole('button', { name: '🎉' }))
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
    await user.click(trigger)

    expect(await screen.findByRole('button', { name: 'Skin tone: Dark' })).toBeTruthy()
  })

  it('does not open while disabled', async () => {
    const user = userEvent.setup()
    render(<EmojiPicker {...shared} disabled />)

    await user.click(screen.getByRole('button', { name: 'Choose an emoji' }))

    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
