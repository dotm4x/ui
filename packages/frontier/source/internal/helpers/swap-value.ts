import { easingSpring } from '../../styles/motion.js'

// Timing and travel after Animate UI's value swap.
const options: KeyframeAnimationOptions = {
  duration: 400,
  easing: `cubic-bezier(${easingSpring.join(',')})`,
  fill: 'both',
}
const shown = { opacity: 1, filter: 'blur(0)', translate: '0 0' }

function away(shift: string): Keyframe {
  return { opacity: 0, filter: 'blur(var(--frontier-blur-subtle))', translate: `0 ${shift}` }
}

/** A copy of the element's text, drawn exactly over it. */
function layer(element: HTMLElement, style: CSSStyleDeclaration, text: string): HTMLSpanElement {
  const copy = element.ownerDocument.createElement('span')
  const line = element.ownerDocument.createElement('span')

  line.textContent = text
  Object.assign(line.style, { overflow: 'hidden', whiteSpace: 'pre', textOverflow: 'ellipsis' })
  copy.ariaHidden = 'true'
  Object.assign(copy.style, {
    position: 'absolute',
    left: `${String(element.offsetLeft)}px`,
    top: `${String(element.offsetTop)}px`,
    width: `${String(element.offsetWidth)}px`,
    height: `${String(element.offsetHeight)}px`,
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    pointerEvents: 'none',
    border: 'solid transparent',
    borderWidth: style.borderWidth,
    padding: style.padding,
    color: style.color,
    font: style.font,
    letterSpacing: style.letterSpacing,
  })
  copy.append(line)
  element.after(copy)

  return copy
}

/**
 * Swaps the text shown by an element, or by an input: the old one rises out into a blur while the
 * new one comes up out of it. The real content stays put. Returns a function that ends the swap.
 */
export function swapValue(element: HTMLElement, from: string, to: string): () => void {
  // Not every DOM, such as jsdom, implements these.
  if (
    from === to ||
    typeof element.animate !== 'function' ||
    (typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  ) {
    return () => undefined
  }

  const style = getComputedStyle(element)
  const outgoing = layer(element, style, from)
  const layers = [outgoing]
  const animations = [outgoing.animate([shown, away('-6px')], options)]

  // An input cannot move without its border, so a layer enters for it while it is unpainted.
  if (element instanceof HTMLInputElement) {
    const incoming = layer(element, style, to)
    const unpainted = { color: 'transparent', caretColor: style.color }

    layers.push(incoming)
    animations.push(
      incoming.animate([away('6px'), shown], options),
      element.animate([unpainted, unpainted], options),
    )
  } else {
    animations.push(element.animate([away('6px'), shown], options))
  }

  const end = (): void => {
    for (const animation of animations) {
      animation.cancel()
    }

    for (const copy of layers) {
      copy.remove()
    }
  }

  const [first] = animations

  if (first) {
    first.onfinish = end
  }

  return end
}
