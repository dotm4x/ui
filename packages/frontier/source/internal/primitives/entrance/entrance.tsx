import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  forwardRef,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { mergeRefs } from '../../../icons/helpers/merge-refs.js'
import { classNames } from '../../helpers/class-names.js'

import './entrance.css'

type EntranceProps = ComponentPropsWithoutRef<'div'> & {
  /** How the content is before it arrives. */
  from: CSSProperties
  delay?: number | undefined
  duration?: number | undefined
}

/** What the entrance effects share: held back until seen, then eased into place. */
export const Entrance = forwardRef<HTMLDivElement, EntranceProps>(function Entrance(
  { from, delay = 0, duration = 0.6, className, style, ...props },
  ref,
) {
  const node = useRef<HTMLDivElement>(null)
  // Only ever held back by the script, so without it the content shows.
  const [waiting, setWaiting] = useState(false)

  useLayoutEffect(() => {
    if (!node.current || typeof IntersectionObserver !== 'function') {
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      const seen = entries.some((entry) => entry.isIntersecting)
      setWaiting(!seen)

      if (seen) {
        observer.disconnect()
      }
    })

    setWaiting(true)
    observer.observe(node.current)

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <div
      {...props}
      ref={mergeRefs(node, ref)}
      className={classNames('frontier-entrance', className)}
      data-waiting={waiting ? '' : undefined}
      style={{
        transitionDelay: `${String(delay)}s`,
        transitionDuration: `${String(duration)}s`,
        ...style,
        ...(waiting ? from : undefined),
      }}
    />
  )
})
