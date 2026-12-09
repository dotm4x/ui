import { type RefObject, useEffect } from 'react'

/** How much faster the way back is than the way there. */
const back = 2

/** The same pose as `time`, within the first turn of the loop, so that going back is short. */
function inFirstTurn(animation: Animation, time: number): number {
  const timing = animation.effect?.getComputedTiming()
  const delay = timing?.delay ?? 0
  const duration = Number(timing?.duration ?? 0)
  const turn = timing?.direction === 'alternate' ? duration * 2 : duration

  return time <= delay || turn === 0 ? time : delay + ((time - delay) % turn)
}

/**
 * Runs the animations of a sketch while its card is pointed at or focused. On leaving, they play
 * backwards to where they began and stop there, instead of snapping to it.
 */
export function useSketchMotion(sketch: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const element = sketch.current
    const card = element?.closest('.m4x-choice-grid__item')

    if (!element || !card) {
      return undefined
    }

    // Each leaving has a number: a card pointed at again must not be stopped by the one before.
    let left = 0
    // Not every browser-like environment has animations to read.
    const animations = (): Animation[] =>
      'getAnimations' in element ? element.getAnimations({ subtree: true }) : []

    const enter = () => {
      left += 1
      element.classList.add('sketch--live')

      for (const animation of animations()) {
        animation.playbackRate = 1
        animation.play()
      }
    }

    const leave = () => {
      left += 1
      const mine = left
      const returning = animations().flatMap((animation) => {
        const time = inFirstTurn(animation, Number(animation.currentTime ?? 0))

        if (time <= 0) {
          return []
        }

        animation.currentTime = time
        animation.playbackRate = -back
        animation.play()

        return [animation.finished]
      })

      // A cancelled animation rejects: the card is gone, and there is nothing left to stop.
      void Promise.all(returning)
        .then(() => {
          if (mine === left) {
            element.classList.remove('sketch--live')
          }
        })
        .catch(() => undefined)
    }

    card.addEventListener('pointerenter', enter)
    card.addEventListener('pointerleave', leave)
    card.addEventListener('focusin', enter)
    card.addEventListener('focusout', leave)

    return () => {
      card.removeEventListener('pointerenter', enter)
      card.removeEventListener('pointerleave', leave)
      card.removeEventListener('focusin', enter)
      card.removeEventListener('focusout', leave)
    }
  }, [sketch])
}
