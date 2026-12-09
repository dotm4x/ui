import { useLayoutEffect, useRef, useState } from 'react'

/**
 * Marks a shared popup while it moves from one trigger to another. Any other change of position, as
 * when the page scrolls, must follow the trigger at once.
 */
export function useTravel(trigger: string | null | undefined): '' | undefined {
  const [travelling, setTravelling] = useState(false)
  const previous = useRef(trigger)

  useLayoutEffect(() => {
    const from = previous.current
    previous.current = trigger

    if (!from || !trigger || from === trigger) {
      setTravelling(false)
      return undefined
    }

    setTravelling(true)
    // shortcut: outlasts the 360ms of --m4x-duration-enter; wait for transitionend if themes lengthen it
    const timer = setTimeout(() => {
      setTravelling(false)
    }, 600)

    return () => {
      clearTimeout(timer)
    }
  }, [trigger])

  return travelling ? '' : undefined
}
