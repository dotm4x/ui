import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { VideoPlayer } from '../../../../source/components/content/video-player/index.js'

describe('VideoPlayer', () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => undefined)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders the video with its tracks and controls', () => {
    render(
      <VideoPlayer src="/demo.mp4" poster="/demo.jpg" title="Demo">
        <track kind="chapters" src="/chapters.vtt" />
      </VideoPlayer>,
    )

    const video = document.querySelector('video')

    expect(screen.getByRole('region', { name: 'Demo' })).toBeInTheDocument()
    expect(video).toHaveAttribute('src', '/demo.mp4')
    expect(video).toHaveAttribute('poster', '/demo.jpg')
    expect(video?.querySelector('track')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Settings' })).toBeInTheDocument()
  })

  it('leaves out what the video or the browser does not offer', () => {
    render(<VideoPlayer src="/demo.mp4" />)

    expect(screen.queryByRole('button', { name: 'Captions' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Play on another device' })).not.toBeInTheDocument()
  })

  it('plays from the big button', async () => {
    const user = userEvent.setup()
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    render(
      <VideoPlayer.Root>
        <VideoPlayer.Media src="/demo.mp4" />
        <VideoPlayer.Overlay />
      </VideoPlayer.Root>,
    )

    await user.click(screen.getByRole('button', { name: 'Play' }))

    expect(play).toHaveBeenCalled()
  })

  it('offers the speeds it is given in the settings', async () => {
    const user = userEvent.setup()
    render(<VideoPlayer src="/demo.mp4" playbackRates={[1, 3]} />)

    await user.click(screen.getByRole('button', { name: 'Settings' }))
    const speed = await screen.findByRole('menuitem', { name: 'Playback speed' })
    speed.focus()
    await user.keyboard('{ArrowRight}')

    expect(await screen.findByRole('menuitemradio', { name: '3×' })).toBeInTheDocument()
  })
})
