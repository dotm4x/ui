import { readDuration } from '../../../internal/helpers/read-duration.js'

/**
 * The transform that puts something drawn in `to` over `from`. `aspect` is the
 * shape of the model: the viewer fits that shape inside its box, so it grows with
 * the height of a wide box and with the width of a narrow one.
 */
export function getFlight(from: DOMRectReadOnly, to: DOMRectReadOnly, aspect?: number): string {
  const fit = ({ height, width }: DOMRectReadOnly) =>
    aspect ? Math.min(height, width / aspect) : height

  if (fit(from) === 0 || fit(to) === 0) {
    return 'none'
  }

  const x = from.x + from.width / 2 - (to.x + to.width / 2)
  const y = from.y + from.height / 2 - (to.y + to.height / 2)

  return `translate(${String(x)}px, ${String(y)}px) scale(${String(fit(from) / fit(to))})`
}

/**
 * Moves an element between two transforms with the motion tokens. It resolves
 * when the movement ends, or at once where the browser cannot animate. A leaving
 * element stays where it arrived until the returned animation is cancelled.
 */
export async function fly(
  element: HTMLElement,
  frames: readonly [string, string],
  motion: 'enter' | 'exit',
): Promise<Animation | undefined> {
  if (typeof (element as Partial<HTMLElement>).animate !== 'function') {
    return undefined
  }

  const style = getComputedStyle(element)
  const duration = readDuration(style.getPropertyValue(`--frontier-duration-${motion}`))
  const easing = style.getPropertyValue('--frontier-easing-emphasized-decelerate').trim()
  const animation = element.animate(
    frames.map((transform) => ({ transform })),
    {
      duration: duration ?? 0,
      easing: easing || 'ease',
      fill: motion === 'exit' ? 'forwards' : 'none',
    },
  )

  // A movement that is cancelled has nothing left to wait for.
  await animation.finished.catch(() => undefined)

  return animation
}

/** Resolves after the browser has drawn this many frames. */
export function afterFrames(count: number): Promise<void> {
  return new Promise((resolve) => {
    const wait = (left: number) => {
      if (left === 0) {
        resolve()
        return
      }

      requestAnimationFrame(() => {
        wait(left - 1)
      })
    }

    wait(count)
  })
}

export interface TPictureOptions {
  idealAspect: boolean
  mimeType: string
  qualityArgument: number
}

/**
 * A picture of the model as a viewer shows it now, cut to its shape and ready to
 * be drawn, or nothing if the viewer cannot make one.
 */
export async function takePicture(viewer: {
  toBlob?: ((options: TPictureOptions) => Promise<Blob>) | undefined
}): Promise<HTMLImageElement | undefined> {
  const blob = await viewer.toBlob?.({
    idealAspect: true,
    mimeType: 'image/webp',
    qualityArgument: 0.92,
  })

  if (!blob) {
    return undefined
  }

  const picture = new Image()
  picture.alt = ''
  picture.src = URL.createObjectURL(blob)
  // Drawn only once decoded, so that it never shows empty.
  await picture.decode()

  return picture
}
