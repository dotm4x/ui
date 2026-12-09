/** Metadata declared at the top of a documentation page. */
export interface DocumentationFrontmatter {
  /** Page title and sidebar label. */
  title: string
  /** Short summary shown under the title and in metadata. */
  description?: string | undefined
  /** Position among siblings. Pages without one sort last, by title. */
  order?: number | undefined
  /** Name of an icon shown beside the title in the sidebar. */
  icon?: string | undefined
  /** Maturity of what the page documents. */
  status?: 'draft' | 'beta' | 'stable' | undefined
  /** Words people may search for, shown under the title. */
  tags?: string[] | undefined
  /** Whether the page appears in the sidebar. Defaults to `true`. */
  sidebar?: boolean | undefined
}

/** A documentation page as the build lists it. */
export interface DocumentationPage {
  /** URL path of the page, such as `/documentation/components/button`. */
  path: string
  /** Content file, relative to the content directory, such as `components/button/index.mdx`. */
  file: string
  frontmatter: DocumentationFrontmatter
  /**
   * Where the page sits in the sidebar, when its address is shorter than that: a component keeps
   * its group there, as in `/documentation/components/actions/button`.
   */
  treePath?: string | undefined
}

/** The part of a page that places it in the tree and the trail. */
export interface NavigationPage {
  frontmatter: Pick<DocumentationFrontmatter, 'title' | 'icon' | 'order' | 'status' | 'sidebar'>
  path: DocumentationPage['path']
  treePath?: DocumentationPage['treePath']
}

/** A node of the navigation tree. */
export interface DocumentationNavigationNode {
  /** Stable identifier. It is the page path, or `<path>#overview` for an overview leaf. */
  id: string
  label: string
  /** Destination. Folders without a page of their own have none. */
  href?: string | undefined
  icon?: string | undefined
  status?: DocumentationFrontmatter['status']
  children?: DocumentationNavigationNode[] | undefined
}

/** One entry of a breadcrumb trail. */
export interface DocumentationBreadcrumb {
  label: string
  href: string
}

/** A neighbouring page in reading order. */
export interface DocumentationNeighbour {
  label: string
  href: string
}
