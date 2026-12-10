import {
  Accessibility,
  Bell,
  Book,
  Bot,
  CaseSensitive,
  CheckCircle,
  Clock,
  Compass,
  Download,
  FileText,
  Home,
  type IconComponent,
  Image,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  ListTree,
  Mcp,
  Paintbrush,
  Palette,
  Pointer,
  Ruler,
  Shapes,
  Skill,
  Sparkles,
  SquarePen,
  Users,
} from '@dotm4x/ui'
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
  users: Users,
  skill: Skill,
  mcp: Mcp,
  'list-tree': ListTree,
  home: Home,
  image: Image,
  layers: Layers,
  'layout-grid': LayoutGrid,
  'layout-dashboard': LayoutDashboard,
  paintbrush: Paintbrush,
  palette: Palette,
  pointer: Pointer,
  shapes: Shapes,
  'square-pen': SquarePen,
  'case-sensitive': CaseSensitive,
  ruler: Ruler,
  sparkles: Sparkles,
}

/** Renders the sidebar icon named in a page's frontmatter, if the site knows it. */
export function renderSidebarIcon(name: string | undefined): ReactNode {
  const Icon = name === undefined ? undefined : sidebarIcons[name]

  return Icon ? <Icon aria-hidden="true" /> : undefined
}
