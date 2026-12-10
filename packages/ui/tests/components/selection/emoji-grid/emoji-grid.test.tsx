import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { beforeAll, describe, expect, it, vi } from 'vitest'

import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'
import {
  EmojiGrid,
  type EmojiResolver,
} from '../../../../source/components/selection/emoji-grid/index.js'

const resolveEmojiData: EmojiResolver = () => ({
  categories: [{ index: 0, label: 'Smileys' }],
  emojis: [{ category: 0, emoji: '😀', label: 'grinning face', tags: ['smile'], version: 1 }],
  locale: 'en',
  skinTones: {
    dark: 'dark',
    light: 'light',
    medium: 'medium',
    'medium-dark': 'medium-dark',
    'medium-light': 'medium-light',
  },
})

describe('EmojiGrid', () => {
  beforeAll(() => {
    // jsdom has no layout, and so no observer of sizes.
    vi.stubGlobal(
      'ResizeObserver',
      class {
        public observe: () => void = vi.fn()
        public unobserve: () => void = vi.fn()
        public disconnect: () => void = vi.fn()
      },
    )
  })

  it('has a search, and forwards the ref and the class name', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <EmojiGrid
        ref={ref}
        className="extra"
        emojiVersion={15}
        resolveEmojiData={resolveEmojiData}
      />,
    )

    expect(screen.getByRole('searchbox', { name: 'Search emoji' })).toBeTruthy()
    expect(ref.current?.className).toContain('m4x-emoji-grid extra')
  })

  it('shows the recent emoji once each, and hides them while people search', async () => {
    const user = userEvent.setup()
    const onEmojiSelect = vi.fn()
    render(
      <EmojiGrid
        emojiVersion={15}
        recentEmojis={['🎉', '🔥', '🎉']}
        resolveEmojiData={resolveEmojiData}
        onEmojiSelect={onEmojiSelect}
      />,
    )

    expect(screen.getByRole('group', { name: 'Recent' }).querySelectorAll('button')).toHaveLength(2)

    await user.click(screen.getByRole('button', { name: '🔥' }))
    expect(onEmojiSelect).toHaveBeenCalledWith({ emoji: '🔥', label: '🔥' })

    await user.type(screen.getByRole('searchbox'), 'smile')
    expect(screen.queryByRole('group', { name: 'Recent' })).toBeNull()
  })

  it('moves one highlight to the recent emoji under the pointer', async () => {
    const user = userEvent.setup()
    render(
      <EmojiGrid
        emojiVersion={15}
        recentEmojis={['🎉', '🔥']}
        resolveEmojiData={resolveEmojiData}
      />,
    )
    const group = screen.getByRole('group', { name: 'Recent' })

    await user.hover(screen.getByRole('button', { name: '🔥' }))

    expect(group.querySelectorAll('.m4x-animated-highlight')).toHaveLength(1)
    expect(group.querySelector('[data-highlighted]')?.textContent).toBe('🔥')
  })

  it('lets people choose a skin tone', async () => {
    const user = userEvent.setup()
    const onSkinToneChange = vi.fn()
    render(
      <EmojiGrid
        emojiVersion={15}
        resolveEmojiData={resolveEmojiData}
        onSkinToneChange={onSkinToneChange}
      />,
    )

    await user.click(await screen.findByRole('button', { name: 'Skin tone: Default' }))
    await user.click(await screen.findByRole('button', { name: 'Medium dark' }))

    expect(onSkinToneChange).toHaveBeenCalledWith('medium-dark')
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Skin tone: Medium dark' }).textContent).toBe('✋🏾')
    })
  })

  it('holds the place of the category tabs and of the emoji while they load', () => {
    render(<EmojiGrid emojiVersion={15} resolveEmojiData={() => new Promise<never>(vi.fn())} />)

    expect(document.querySelectorAll('.m4x-emoji-grid__categories-placeholder > *')).toHaveLength(9)
    expect(screen.queryByRole('toolbar')).toBeNull()
  })

  it('takes its language from LocaleProvider', () => {
    render(
      <LocaleProvider locale="es">
        <EmojiGrid resolveEmojiData={resolveEmojiData} />
      </LocaleProvider>,
    )

    expect(screen.getByRole('searchbox', { name: 'Buscar emoji' })).toBeTruthy()
  })
})
