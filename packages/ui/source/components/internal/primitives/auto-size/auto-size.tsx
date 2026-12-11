import { animate, type AnimationPlaybackControls, useReducedMotion } from 'motion/react'
import { type ReactElement, type ReactNode, type Ref, useCallback, useEffect, useRef } from 'react'

import { springLayout } from '../../../../styles/motion.js'

import './auto-size.css'

/** Dimensions that follow the content size. */
export type AutoSizeAxis = 'vertical' | 'horizontal' | 'both'

/** Props for {@link AutoSize}. */
export interface AutoSizeProps {
  /** Which dimensions animate when the content size changes. Defaults to `vertical`. */
  axis?: AutoSizeAxis | undefined
  /** Spring or tween applied to each size change. Defaults to the layout spring. */
  transition?: AutoSizeTransition | undefined
  /**
   * Animates the size changes. With `false` they apply at once, as under reduced motion, so
   * content that enters with its own animation appears whole before the size follows.
   * @default `true`
   */
  animate?: boolean | undefined
  /** Extra class for component-specific layout. */
  className?: string | undefined
  /** Ref to the animated container element. */
  ref?: Ref<HTMLDivElement> | undefined
  children?: ReactNode | undefined
}

/** Motion options accepted for each size change. */
export type AutoSizeTransition = typeof springLayout | { type: 'tween'; duration: number }

interface MeasuredSize {
  width: number
  height: number
}

function assignRef(ref: Ref<HTMLDivElement> | undefined, node: HTMLDivElement | null) {
  if (typeof ref === 'function') {
    ref(node)
  } else if (ref) {
    ref.current = node
  }
}

function animatesWidth(axis: AutoSizeAxis): boolean {
  return axis === 'horizontal' || axis === 'both'
}

function animatesHeight(axis: AutoSizeAxis): boolean {
  return axis === 'vertical' || axis === 'both'
}

/**
 * Animates its own width or height to match the size of its content, so that
 * changes in the content glide instead of snapping. The content is measured
 * with a ResizeObserver, and the container is animated with Motion.
 */
export function AutoSize({
  axis = 'vertical',
  transition = springLayout,
  animate: animates = true,
  className,
  ref,
  children,
}: AutoSizeProps): ReactElement {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion() ?? false
  const latestOptions = useRef({ axis, transition, prefersReducedMotion, animates })
  latestOptions.current = { axis, transition, prefersReducedMotion, animates }

  const setContainer = useCallback(
    (node: HTMLDivElement | null) => {
      containerRef.current = node
      assignRef(ref, node)
    },
    [ref],
  )

  useEffect(() => {
    const container = containerRef.current
    const content = contentRef.current

    if (!container || !content) {
      return undefined
    }

    let measuredState = false
    let animationToken = 0
    let activeControls: AnimationPlaybackControls[] = []

    const stopAnimations = () => {
      activeControls.forEach((control) => {
        control.stop()
      })
      activeControls = []
    }

    const applySize = (size: MeasuredSize) => {
      const { axis: currentAxis } = latestOptions.current

      if (animatesWidth(currentAxis)) {
        container.style.width = `${String(size.width)}px`
      }

      if (animatesHeight(currentAxis)) {
        container.style.height = `${String(size.height)}px`
      }
    }

    const animateSize = (from: MeasuredSize, to: MeasuredSize) => {
      const { axis: currentAxis, transition: currentTransition } = latestOptions.current
      const token = ++animationToken

      stopAnimations()
      container.dataset.animating = ''
      applySize(from)

      const finish = () => {
        if (token === animationToken) {
          delete container.dataset.animating
        }
      }

      const animateDimension = (dimension: 'width' | 'height', start: number, end: number) => {
        activeControls.push(
          animate(start, end, {
            ...currentTransition,
            onUpdate: (latest) => {
              container.style[dimension] = `${String(latest)}px`
            },
            onComplete: finish,
          }),
        )
      }

      if (animatesWidth(currentAxis)) {
        animateDimension('width', from.width, to.width)
      }

      if (animatesHeight(currentAxis)) {
        animateDimension('height', from.height, to.height)
      }
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]

      if (!entry) {
        return
      }

      const target: MeasuredSize = {
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      }

      // Both at zero means it is not shown, as in a popup kept closed: what it measures next is
      // its own size, not a change to travel to.
      if (target.width === 0 && target.height === 0) {
        measuredState = false
        animationToken++
        stopAnimations()
        delete container.dataset.animating
        container.style.width = ''
        container.style.height = ''
        return
      }

      if (
        !measuredState ||
        !latestOptions.current.animates ||
        latestOptions.current.prefersReducedMotion
      ) {
        measuredState = true
        animationToken++
        stopAnimations()
        delete container.dataset.animating
        applySize(target)
        return
      }

      // The size applied last, which a flex or grid parent may be stretching on screen: starting
      // from the stretched one would push its neighbours away before easing back.
      const from: MeasuredSize = {
        width: Number.parseFloat(container.style.width) || container.offsetWidth,
        height: Number.parseFloat(container.style.height) || container.offsetHeight,
      }
      const { axis: currentAxis } = latestOptions.current
      const widthChanged = animatesWidth(currentAxis) && from.width !== target.width
      const heightChanged = animatesHeight(currentAxis) && from.height !== target.height

      if (!widthChanged && !heightChanged) {
        return
      }

      animateSize(from, target)
    })

    observer.observe(content)

    return () => {
      observer.disconnect()
      animationToken++
      stopAnimations()
      delete container.dataset.animating
    }
  }, [])

  return (
    <div
      ref={setContainer}
      data-axis={axis}
      className={['m4x-auto-size', className].filter(Boolean).join(' ')}
    >
      <div ref={contentRef} className="m4x-auto-size__content">
        {children}
      </div>
    </div>
  )
}
