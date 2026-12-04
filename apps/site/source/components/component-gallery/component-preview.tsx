'use client'

import {
  Component,
  lazy,
  type ReactElement,
  type ReactNode,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

/** A miniature that fails leaves its place empty: the card still leads to the page. */
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  public override state: { failed: boolean } = { failed: false }

  public static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true }
  }

  public override render(): ReactNode {
    return this.state.failed ? null : this.props.children
  }
}

/** A demo drawn small, and only once it is near the screen. It cannot be used from here. */
export function ComponentPreview({
  directory,
  file,
}: {
  directory: string | undefined
  file: string | undefined
}): ReactElement {
  const frame = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const Example = useMemo(
    () =>
      directory && file
        ? lazy(() => import(`../../../documentation/content/${directory}/demos/${file}`))
        : undefined,
    [directory, file],
  )

  useEffect(() => {
    const element = frame.current

    if (!element || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={frame} aria-hidden="true" className="component-gallery__preview" inert>
      {/* A page about a hook has nothing to draw. */}
      {!Example && <span className="component-gallery__none">No preview</span>}
      {near && Example && (
        <Quiet>
          <Suspense fallback={null}>
            <div className="component-gallery__miniature">
              <Example />
            </div>
          </Suspense>
        </Quiet>
      )}
    </div>
  )
}
