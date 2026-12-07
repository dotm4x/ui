/** A time in seconds as `m:ss`, or `h:mm:ss` from one hour on. */
export function formatTime(seconds: number): string {
  const total = Number.isFinite(seconds) ? Math.max(Math.floor(seconds), 0) : 0
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor(total / 60) % 60
  const rest = String(total % 60).padStart(2, '0')

  return hours > 0
    ? `${String(hours)}:${String(minutes).padStart(2, '0')}:${rest}`
    : `${String(minutes)}:${rest}`
}

export function findCue<TCue extends { endTime: number; startTime: number }>(
  cues: readonly TCue[],
  time: number,
): TCue | undefined {
  return cues.find((cue) => time >= cue.startTime && time < cue.endTime)
}

export interface TThumbnail {
  url: string
  /** The tile inside a sprite; a cue without it shows the whole image. */
  tile?: { height: number; width: number; x: number; y: number }
}

/** Reads a thumbnail cue such as `sprite.jpg#xywh=0,0,160,90`, relative to its track. */
export function parseThumbnail(text: string, trackSource: string | null): TThumbnail | undefined {
  const [path = '', fragment] = text.trim().split('#xywh=')

  if (!path) {
    return undefined
  }

  const base = new URL(trackSource ?? '', document.baseURI)
  const url = new URL(path, base).href
  const [x, y, width, height] = (fragment ?? '').split(',').map(Number)

  return x !== undefined && y !== undefined && width && height
    ? { url, tile: { x, y, width, height } }
    : { url }
}
