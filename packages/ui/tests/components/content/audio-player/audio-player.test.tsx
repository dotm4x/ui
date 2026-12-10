import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  AudioPlayer,
  type AudioTrack,
} from '../../../../source/components/content/audio-player/index.js'
import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'
import { useMediaPlayer } from '../../../../source/components/content/media-player/index.js'

const wave = vi.hoisted(() => ({
  create: vi.fn(),
  destroy: vi.fn(),
  errors: [] as (() => void)[],
}))

vi.mock('wavesurfer.js', () => ({
  default: {
    create: wave.create.mockImplementation(() => ({
      destroy: wave.destroy,
      setOptions: vi.fn(),
      on: (_event: string, listener: () => void) => {
        wave.errors.push(listener)
      },
    })),
  },
}))

const tracks: AudioTrack[] = [
  { src: '/one.mp3', title: 'First', artist: 'Ada', duration: 61 },
  { src: '/two.mp3', title: 'Second' },
]

function audioElement() {
  const element = document.querySelector('audio')

  if (!element) {
    throw new Error('No audio element.')
  }

  return element
}

describe('AudioPlayer', () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => undefined)
    wave.errors.length = 0
  })

  afterEach(() => {
    vi.restoreAllMocks()
    wave.create.mockClear()
  })

  it('names the region after the title and plays', async () => {
    const user = userEvent.setup()
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    render(<AudioPlayer src="/one.mp3" title="Episode 4" />)

    await user.click(screen.getByRole('button', { name: 'Play' }))

    expect(screen.getByRole('region', { name: 'Episode 4' })).toBeInTheDocument()
    expect(audioElement()).toHaveAttribute('src', '/one.mp3')
    expect(play).toHaveBeenCalled()
  })

  it('translates the labels and uses the seek step', () => {
    render(
      <LocaleProvider locale="es">
        <AudioPlayer src="/one.mp3" seekSeconds={15} />
      </LocaleProvider>,
    )

    expect(screen.getByRole('button', { name: 'Reproducir' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /15/ })).toHaveLength(2)
    expect(screen.queryByRole('button', { name: 'Next track' })).not.toBeInTheDocument()
  })

  it('changes track from the buttons and the playlist', async () => {
    const user = userEvent.setup()
    const onTrackIndexChange = vi.fn()
    render(<AudioPlayer tracks={tracks} onTrackIndexChange={onTrackIndexChange} />)

    await user.click(screen.getByRole('button', { name: 'Next track' }))

    expect(audioElement()).toHaveAttribute('src', '/two.mp3')
    expect(screen.getByRole('region', { name: 'Second' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /First/ }))

    expect(screen.getByRole('button', { name: /First/ })).toHaveAttribute('aria-current', 'true')
    expect(onTrackIndexChange.mock.calls).toEqual([[1], [0]])
  })

  it('moves to the next track when one ends', () => {
    render(<AudioPlayer tracks={tracks} />)

    fireEvent.ended(audioElement())

    expect(audioElement()).toHaveAttribute('src', '/two.mp3')
  })

  it('repeats the track', async () => {
    const user = userEvent.setup()
    render(<AudioPlayer src="/one.mp3" />)

    await user.click(screen.getByRole('button', { name: 'Repeat' }))

    expect(audioElement().loop).toBe(true)
    expect(screen.getByRole('button', { name: 'Repeat' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('draws the wave, and falls back to a bar when it cannot read the file', async () => {
    // jsdom never picks a source, which a browser does as soon as it reads `src`.
    vi.spyOn(HTMLMediaElement.prototype, 'currentSrc', 'get').mockReturnValue('/one.mp3')
    render(<AudioPlayer src="/one.mp3" peaks={[[0, 1, 0]]} />)
    fireEvent.loadStart(audioElement())

    await vi.waitFor(() => {
      expect(wave.create).toHaveBeenCalled()
    })

    expect(screen.getByRole('slider', { name: 'Seek' })).toHaveAttribute('aria-valuetext')

    act(() => {
      wave.errors.at(-1)?.()
    })

    expect(document.querySelector('.m4x-media__timeline')).toBeInTheDocument()
  })

  it('lets a custom control read the state', () => {
    function State() {
      return <output>{useMediaPlayer((state) => state.paused) ? 'Paused' : 'Playing'}</output>
    }

    render(
      <AudioPlayer.Root>
        <AudioPlayer.Media src="/one.mp3" />
        <State />
      </AudioPlayer.Root>,
    )

    expect(screen.getByRole('status')).toHaveTextContent('Paused')
  })

  it('requires a Root around its parts', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)

    expect(() => render(<AudioPlayer.Playlist />)).toThrow()
  })
})
