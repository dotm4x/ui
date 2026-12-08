import type {
  DocumentationBreadcrumb,
  DocumentationNavigationNode,
  DocumentationNeighbour,
  DocumentationPage,
} from './types.ts'

const rootPath = '/documentation'

interface TrieNode {
  segment: string
  path: string
  children: Map<string, TrieNode>
  page?: DocumentationPage | undefined
}

function segmentsOf(path: string): string[] {
  return path.split('/').slice(2).filter(Boolean)
}

function sentenceCase(segment: string): string {
  const words = segment.replaceAll('-', ' ')

  return words.charAt(0).toUpperCase() + words.slice(1)
}

function createTrieNode(segment: string, path: string): TrieNode {
  return { segment, path, children: new Map() }
}

function insert(root: TrieNode, page: DocumentationPage): void {
  let node = root

  for (const segment of segmentsOf(page.treePath ?? page.path)) {
    const path = `${node.path}/${segment}`
    const existing = node.children.get(segment)
    const next = existing ?? createTrieNode(segment, path)

    node.children.set(segment, next)
    node = next
  }

  node.page = page
}

function orderOf(node: DocumentationNavigationNode, orders: Map<string, number>): number {
  return orders.get(node.id) ?? Number.POSITIVE_INFINITY
}

function sortNodes(nodes: DocumentationNavigationNode[], orders: Map<string, number>): void {
  nodes.sort((a, b) => {
    const difference = orderOf(a, orders) - orderOf(b, orders)

    if (difference !== 0 && !Number.isNaN(difference)) {
      return difference
    }

    return a.label.localeCompare(b.label)
  })
}

function toNode(trie: TrieNode, orders: Map<string, number>): DocumentationNavigationNode {
  const { page } = trie
  const label = page?.frontmatter.title ?? sentenceCase(trie.segment)
  const base: DocumentationNavigationNode = { id: trie.path, label }

  if (page?.frontmatter.icon) {
    base.icon = page.frontmatter.icon
  }

  if (page?.frontmatter.status) {
    base.status = page.frontmatter.status
  }

  if (page?.frontmatter.order !== undefined) {
    orders.set(base.id, page.frontmatter.order)
  }

  if (trie.children.size === 0) {
    return { ...base, href: page?.path ?? trie.path }
  }

  const children = [...trie.children.values()].map((child) => toNode(child, orders))

  sortNodes(children, orders)

  if (page) {
    children.unshift({ id: `${trie.path}#overview`, label: 'Overview', href: trie.path })
  }

  return { ...base, children }
}

/**
 * Builds the sidebar tree from the pages. A folder becomes a section. A
 * section that also has a page of its own gets an `Overview` leaf first, so
 * a row never toggles and navigates at once.
 */
export function buildNavigationTree(pages: DocumentationPage[]): DocumentationNavigationNode[] {
  const root = createTrieNode('', rootPath)
  const orders = new Map<string, number>()
  const visible = pages.filter((page) => page.frontmatter.sidebar !== false)
  const rootPage = visible.find((page) => page.path === rootPath)

  for (const page of visible) {
    if (page.path !== rootPath) {
      insert(root, page)
    }
  }

  const nodes = [...root.children.values()].map((child) => toNode(child, orders))

  if (rootPage) {
    const rootNode: DocumentationNavigationNode = {
      id: rootPage.path,
      label: rootPage.frontmatter.title,
      href: rootPage.path,
    }

    if (rootPage.frontmatter.icon) {
      rootNode.icon = rootPage.frontmatter.icon
    }

    orders.set(rootNode.id, rootPage.frontmatter.order ?? 0)
    nodes.push(rootNode)
  }

  sortNodes(nodes, orders)

  return nodes
}

/** Lists the destinations of the tree in reading order. */
export function listNavigationLeaves(
  tree: DocumentationNavigationNode[],
): (DocumentationNavigationNode & { href: string })[] {
  const leaves: (DocumentationNavigationNode & { href: string })[] = []

  for (const node of tree) {
    if (node.href !== undefined) {
      leaves.push({ ...node, href: node.href })
    }

    if (node.children) {
      leaves.push(...listNavigationLeaves(node.children))
    }
  }

  return leaves
}

/** Finds the pages around a path in reading order. */
export function getNeighbours(
  leaves: { label: string; href: string }[],
  path: string,
): { previous?: DocumentationNeighbour; next?: DocumentationNeighbour } {
  const index = leaves.findIndex((leaf) => leaf.href === path)

  if (index === -1) {
    return {}
  }

  const result: { previous?: DocumentationNeighbour; next?: DocumentationNeighbour } = {}
  const previous = leaves[index - 1]
  const next = leaves[index + 1]

  if (previous) {
    result.previous = { label: previous.label, href: previous.href }
  }

  if (next) {
    result.next = { label: next.label, href: next.href }
  }

  return result
}

/** Lists the trail from the documentation root to a page. */
export function getBreadcrumbs(
  pages: DocumentationPage[],
  path: string,
): DocumentationBreadcrumb[] {
  const trail: DocumentationBreadcrumb[] = [{ label: 'Documentation', href: rootPath }]
  const placed = pages.find((page) => page.path === path)?.treePath ?? path
  let current = rootPath

  for (const segment of segmentsOf(placed)) {
    current = `${current}/${segment}`
    const match = pages.find((page) => (page.treePath ?? page.path) === current)

    trail.push({
      label: match?.frontmatter.title ?? sentenceCase(segment),
      href: match?.path ?? current,
    })
  }

  return trail
}
