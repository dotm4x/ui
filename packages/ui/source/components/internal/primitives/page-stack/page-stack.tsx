import {
  Children,
  createContext,
  type HTMLAttributes,
  isValidElement,
  type ReactElement,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { classNames } from '../../helpers/class-names.js'

import './page-stack.css'

interface PageStackState {
  /** The first page, then every page opened on top of it. */
  stack: readonly string[]
  push: (id: string) => void
  pop: () => void
}

const pageStackContext = createContext<PageStackState | null>(null)

export function usePageStack(componentName: string): PageStackState {
  const context = useContext(pageStackContext)

  if (!context) {
    throw new Error(`${componentName} must be used within a page stack.`)
  }

  return context
}

/** The attribute that names the page an element opens, to give it the focus back on return. */
export const pageTargetAttribute = 'data-page-to'

/**
 * Pages on top of each other, one shown at a time. The first `PageStackPage` is where it starts and
 * what gives it its height; every page stays mounted, so what was typed in one is still there.
 */
export function PageStack({
  children,
  className,
  stack,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  /** The pages open, first to last, when the owner moves between them and keeps the focus. */
  stack?: readonly string[] | undefined
}): ReactElement {
  const first = Children.toArray(children).find((child) => isValidElement<{ id: string }>(child))
  const root = first?.props.id ?? ''
  const [opened, setOpened] = useState<readonly string[]>([])
  const element = useRef<HTMLDivElement>(null)
  const left = useRef<string | undefined>(undefined)
  const moved = useRef(false)

  const state = useMemo<PageStackState>(
    () => ({
      stack: stack ?? [root, ...opened],
      push: (id) => {
        moved.current = true
        left.current = undefined
        setOpened((pages) => (pages.at(-1) === id ? pages : [...pages, id]))
      },
      pop: () => {
        moved.current = true
        left.current = opened.at(-1)
        setOpened((pages) => pages.slice(0, -1))
      },
    }),
    [opened, root, stack],
  )

  // The focus follows: into the page that opens, and back to what opened the one that closes.
  useEffect(() => {
    if (!moved.current) {
      return
    }

    const page = element.current?.querySelector<HTMLElement>(':scope > [data-state="current"]')
    const trigger = left.current
      ? page?.querySelector<HTMLElement>(`[${pageTargetAttribute}="${left.current}"]`)
      : page?.querySelector<HTMLElement>('button, [href], input, select, textarea, [tabindex]')

    ;(trigger ?? page)?.focus({ preventScroll: true })
  }, [opened])

  return (
    <pageStackContext.Provider value={state}>
      <div {...props} ref={element} className={classNames('m4x-page-stack', className)}>
        {children}
      </div>
    </pageStackContext.Provider>
  )
}

export function PageStackPage({
  id,
  className,
  style,
  ...props
}: HTMLAttributes<HTMLDivElement> & { id: string }): ReactElement {
  const { stack } = usePageStack('PageStackPage')
  const depth = stack.indexOf(id)
  const current = stack.at(-1) === id
  // A page that is not open waits past the end, above the others, so it leaves on top of them.
  const idle = depth === -1 ? 'ahead' : 'behind'
  const place = current ? 'current' : idle

  return (
    <div
      {...props}
      className={classNames('m4x-page-stack__page', className)}
      data-root={stack[0] === id ? '' : undefined}
      data-state={place}
      inert={!current}
      style={{ ...style, zIndex: depth === -1 ? stack.length : depth }}
      tabIndex={-1}
    />
  )
}
