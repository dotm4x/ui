'use client'

import {
  Accessibility,
  Bell,
  Book,
  Bot,
  CheckCircle,
  Clock,
  Compass,
  Download,
  FileText,
  Home,
  type IconComponent,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  Palette,
  Pointer,
  Shapes,
  SquarePen,
} from '@rayscale/frontier'
import type { ReactNode } from 'react'

const sidebarIcons: { [name: string]: IconComponent | undefined } = {
  accessibility: Accessibility,
  bell: Bell,
  book: Book,
  bot: Bot,
  'check-circle': CheckCircle,
  clock: Clock,
  compass: Compass,
  download: Download,
  'file-text': FileText,
  home: Home,
  layers: Layers,
  'layout-grid': LayoutGrid,
  'layout-dashboard': LayoutDashboard,
  palette: Palette,
  pointer: Pointer,
  shapes: Shapes,
  'square-pen': SquarePen,
}

/** Renders the sidebar icon named in a page's frontmatter, if the site knows it. */
export function renderSidebarIcon(name: string | undefined): ReactNode {
  const Icon = name === undefined ? undefined : sidebarIcons[name]

  return Icon ? <Icon aria-hidden="true" /> : undefined
}
