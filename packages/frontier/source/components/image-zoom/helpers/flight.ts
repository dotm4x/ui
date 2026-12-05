import { readDuration } from '../../../internal/helpers/read-duration.js'

/** Where the image starts, as seen from where it rests in the middle of the screen. */
export interface TFlight {
  /** The part of the image that the trigger shows, as a `clip-path`, when it crops the image. */
  readonly clip: string | null
  /** Corner radius of the image at the start, in pixels, so that it looks like the trigger's. */
  readonly radius: number
  readonly transform: string
}

interface TArea {
  readonly bottom: number
  readonly left: number
  readonly right: number
  readonly top: number
}

/** Where `object-position` puts a picture along one side, from the room that is left over. */
function readOffset(position: string | undefined, room: number): number {
  const length = Number.parseFloat(position ?? '')
  if (position?.endsWith('px')) {
    return length
  }

  // shortcut: a `calc()` position reads as the center, until a trigger needs one.
  return position?.endsWith('%') ? (room * length) / 100 : room / 2
}

/**
 * Measures the picture of a thumbnail: where all of it is drawn, which `object-fit` can make larger
 * or smaller than the box inside the border and the padding, and the part of it that is painted.
 */
function measurePicture(thumbnail: Element): { drawn: TArea; painted: TArea } {
  const rect = thumbnail.getBoundingClientRect()
  const style = getComputedStyle(thumbnail)
  const space = (side: 'Bottom' | 'Left' | 'Right' | 'Top'): number =>
    (Number.parseFloat(style[`padding${side}`]) || 0) +
    (Number.parseFloat(style[`border${side}Width`]) || 0)
  const box = {
    bottom: rect.bottom - space('Bottom'),
    left: rect.left + space('Left'),
    right: rect.right - space('Right'),
    top: rect.top + space('Top'),
  }
  const width = box.right - box.left
  const height = box.bottom - box.top
  const natural = thumbnail instanceof HTMLImageElement ? thumbnail : null
  const fit = style.objectFit

  // `fill`, the default, draws the picture over the whole box.
  if (!natural?.naturalWidth || !natural.naturalHeight || !fit || fit === 'fill') {
    return { drawn: box, painted: box }
  }

  const ratios = [width / natural.naturalWidth, height / natural.naturalHeight]
  const factors: { readonly [fit: string]: number | undefined } = {
    contain: Math.min(...ratios),
    cover: Math.max(...ratios),
    none: 1,
    'scale-down': Math.min(1, ...ratios),
  }
  const factor = factors[fit] ?? 1
  const drawnWidth = natural.naturalWidth * factor
  const drawnHeight = natural.naturalHeight * factor
  const [x, y] = style.objectPosition.split(' ')
  const left = box.left + readOffset(x, width - drawnWidth)
  const top = box.top + readOffset(y, height - drawnHeight)
  const drawn = { bottom: top + drawnHeight, left, right: left + drawnWidth, top }

  return {
    drawn,
    painted: {
      bottom: Math.min(drawn.bottom, box.bottom),
      left: Math.max(drawn.left, box.left),
      right: Math.min(drawn.right, box.right),
      top: Math.max(drawn.top, box.top),
    },
  }
}

/**
 * Measures how to put the frame over the picture of the trigger: moved to its center, scaled to its
 * width, and cropped to what the trigger shows of it.
 */
export function measureFlight(frame: HTMLElement, trigger: HTMLElement): TFlight | null {
  const thumbnail = trigger.querySelector('img') ?? trigger
  const { drawn, painted } = measurePicture(thumbnail)

  // The frame is measured where it rests, before it moves, so room kept around it is counted.
  const rest = frame.getBoundingClientRect()

  if (rest.width === 0 || painted.right <= painted.left) {
    return null
  }

  const scale = (drawn.right - drawn.left) / rest.width
  const x = (drawn.left + drawn.right) / 2 - (rest.left + rest.width / 2)
  const y = (drawn.top + drawn.bottom) / 2 - (rest.top + rest.height / 2)

  // The corners of the painted picture lose what the padding and the empty room already take.
  const outer = thumbnail.getBoundingClientRect()
  const corner = Number.parseFloat(getComputedStyle(thumbnail).borderTopLeftRadius) || 0
  const inner = Math.max(0, corner - Math.max(painted.left - outer.left, painted.top - outer.top))
  const radius = inner / scale

  // The sides that are cut off, in the pixels of the frame before it is scaled.
  const crop = [
    painted.top - drawn.top,
    drawn.right - painted.right,
    drawn.bottom - painted.bottom,
    painted.left - drawn.left,
  ].map((side) => side / scale)
  const inset = crop.map((side) => `${String(side)}px`).join(' ')

  return {
    clip: crop.some((side) => side > 0.5) ? `inset(${inset} round ${String(radius)}px)` : null,
    radius,
    transform: `translate(${String(x)}px, ${String(y)}px) scale(${String(scale)})`,
  }
}

/** Reads a duration and an easing from the motion tokens, so the flight moves like everything else. */
export function readMotion(
  element: HTMLElement,
  durationToken: string,
  easingToken: string,
): { duration: number; easing: string } {
  const style = getComputedStyle(element)

  return {
    duration: readDuration(style.getPropertyValue(durationToken)) ?? 0,
    easing: style.getPropertyValue(easingToken).trim() || 'ease',
  }
}
