import { describe, expect, it } from 'vitest'

import {
  findCue,
  formatTime,
  parseThumbnail,
} from '../../../../../source/components/internal/primitives/media/format.js'

describe('formatTime', () => {
  it.each([
    [0, '0:00'],
    [9.9, '0:09'],
    [75, '1:15'],
    [3661, '1:01:01'],
    [-4, '0:00'],
    [Number.NaN, '0:00'],
  ])('writes %s seconds as %s', (seconds, text) => {
    expect(formatTime(seconds)).toBe(text)
  })
})

describe('findCue', () => {
  it('finds the cue that covers a time', () => {
    const cues = [
      { startTime: 0, endTime: 10, text: 'Intro' },
      { startTime: 10, endTime: 20, text: 'End' },
    ]

    expect(findCue(cues, 10)?.text).toBe('End')
    expect(findCue(cues, 20)).toBeUndefined()
  })
})

describe('parseThumbnail', () => {
  it('reads a tile of a sprite relative to its track', () => {
    expect(parseThumbnail('sprite.jpg#xywh=160,0,160,90', 'https://a.test/t/v.vtt')).toEqual({
      url: 'https://a.test/t/sprite.jpg',
      tile: { x: 160, y: 0, width: 160, height: 90 },
    })
  })

  it('shows a whole image when there is no tile', () => {
    expect(parseThumbnail('https://a.test/1.jpg', null)).toEqual({ url: 'https://a.test/1.jpg' })
    expect(parseThumbnail(' ', null)).toBeUndefined()
  })
})
