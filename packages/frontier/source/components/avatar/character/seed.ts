// Adapted from blobatar (MIT). See NOTICE.md.

const feed = (state: number, bytes: Uint8Array): number => {
  let hash = state

  for (const byte of bytes) {
    hash = Math.imul(hash ^ byte, 3432918353)
    hash = (hash << 13) | (hash >>> 19)
  }

  return hash
}

const finalize = (state: number): number => {
  let hash = Math.imul(state ^ (state >>> 16), 2246822507)
  hash = Math.imul(hash ^ (hash >>> 13), 3266489909)

  return (hash ^ (hash >>> 16)) >>> 0
}

/** Reads the choices a seed makes. Each key has its own number, so a new one moves no other. */
export interface TTraits {
  /** A number in `[0, 1)`. */
  (key: string): number
  /** A number from `min` to `max`. */
  between: (key: string, min: number, max: number) => number
  /** A whole number from `min` to `max`, both included. */
  whole: (key: string, min: number, max: number) => number
  /** One of the items. */
  pick: <TItem>(key: string, items: readonly TItem[]) => TItem | undefined
}

export function traits(seed: string): TTraits {
  const utf8 = new TextEncoder()
  const text = seed.normalize('NFC').trim().toLowerCase()
  const state = feed(1779033703 ^ text.length, utf8.encode(text))
  const read = ((key: string) =>
    finalize(feed(feed(state, Uint8Array.of(0xff)), utf8.encode(key))) / 4294967296) as TTraits

  read.between = (key, min, max) => min + read(key) * (max - min)
  read.whole = (key, min, max) => min + Math.floor(read(key) * (max - min + 1))
  read.pick = (key, items) => items[Math.floor(read(key) * items.length)]

  return read
}
