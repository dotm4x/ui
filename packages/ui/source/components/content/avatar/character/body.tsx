import { animate } from 'motion/react'
import { type ReactElement, useLayoutEffect, useRef, useState } from 'react'

import { between, outline } from './outline.js'
import { reshape } from './use-tween.js'

/**
 * The body of a character. When its shape changes it turns into the new one, and at rest it is the
 * paths of that shape as they are.
 */
export function Body({ paths, still }: { paths: readonly string[]; still: boolean }): ReactElement {
  const key = paths.join('')
  const [morph, setMorph] = useState<string | null>(null)
  const shown = useRef({ key, radii: null as number[] | null, paths })

  useLayoutEffect(() => {
    const last = shown.current

    if (last.key === key) {
      return undefined
    }

    // From wherever it got to, if the shape changed again on the way.
    const from = last.radii ?? outline(last.paths)
    const to = outline(paths)

    shown.current = { key, radii: null, paths }

    if (still) {
      setMorph(null)

      return undefined
    }

    setMorph(between(from, to, 0))

    const run = animate(0, 1, {
      ...reshape,
      onUpdate: (progress) => {
        shown.current.radii = to.map(
          (end, index) => (from[index] ?? end) + (end - (from[index] ?? end)) * progress,
        )
        setMorph(between(from, to, progress))
      },
      onComplete: () => {
        shown.current.radii = null
        setMorph(null)
      },
    })

    return () => {
      run.stop()
    }
  }, [key, still])

  return (
    <>{morph === null ? paths.map((path) => <path key={path} d={path} />) : <path d={morph} />}</>
  )
}
