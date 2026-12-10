import { Button, PanelLeft, Sheet, Tree, type TreeNode } from '@dotm4x/ui'
import { type ReactElement, type RefObject, useEffect, useMemo, useRef, useState } from 'react'

import { renderSidebarIcon } from '#/documentation/icons.tsx'
import type { DocumentationNavigationNode } from '#/documentation/types.ts'
import { usePathname } from '#/router.tsx'
import { sitePath } from '#/site-path.ts'

import { useDocumentationNavigation } from './documentation-provider.tsx'

function toTreeNode(node: DocumentationNavigationNode): TreeNode {
  return {
    id: node.id,
    label: node.label,
    href: node.href === undefined ? undefined : sitePath(node.href),
    icon: renderSidebarIcon(node.icon),
    children: node.children?.map(toTreeNode),
  }
}

function DocumentationTree({
  onNavigate,
}: {
  onNavigate?: (() => void) | undefined
}): ReactElement {
  const pathname = usePathname()
  const { navigationTree, readingOrder } = useDocumentationNavigation()
  const items = useMemo(() => navigationTree.map(toTreeNode), [navigationTree])
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const activeId = readingOrder.find((leaf) => leaf.href === clean)?.id

  return (
    <Tree aria-label="Documentation" items={items} activeId={activeId} onNavigate={onNavigate} />
  )
}

/**
 * Keeps the scroll of an element across a move between pages: the browser forgets it when Astro
 * carries the element into the new document.
 */
function useKeptScroll(element: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    let top = 0
    const keep = () => {
      top = element.current?.scrollTop ?? 0
    }

    const restore = () => {
      if (element.current) {
        element.current.scrollTop = top
      }
    }

    document.addEventListener('astro:before-swap', keep)
    document.addEventListener('astro:after-swap', restore)

    return () => {
      document.removeEventListener('astro:before-swap', keep)
      document.removeEventListener('astro:after-swap', restore)
    }
  }, [element])
}

/** The documentation tree as a floating panel. It is always open and hidden on narrow screens. */
export function DocumentationNav(): ReactElement {
  const nav = useRef<HTMLElement>(null)
  useKeptScroll(nav)

  return (
    <nav ref={nav} className="documentation-nav" aria-label="Documentation">
      <DocumentationTree />
    </nav>
  )
}

/** On narrow screens, a button that opens the documentation tree in a sheet. */
export function DocumentationNavSheet(): ReactElement {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen} side="left">
      <Sheet.Trigger>
        <Button variant="ghost" size="icon" aria-label="Menu" className="documentation-nav-trigger">
          <PanelLeft aria-hidden="true" />
        </Button>
      </Sheet.Trigger>
      <Sheet.Content size="small">
        <Sheet.Header>
          <Sheet.Title>Documentation</Sheet.Title>
        </Sheet.Header>
        <DocumentationTree
          onNavigate={() => {
            setOpen(false)
          }}
        />
      </Sheet.Content>
    </Sheet>
  )
}
