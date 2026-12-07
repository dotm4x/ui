import { type CallToolResult, McpServer } from '@modelcontextprotocol/server'
import { z } from 'zod'

import type { TContent } from './content.js'
import { checklistAreas, installGuide, reviewChecklist } from './guides.js'
import {
  findComponent,
  findIcons,
  getGuideline,
  listComponents,
  listGuidelines,
  searchDemos,
  searchDocs,
} from './queries.js'
import { answers, checkTheme, createTheme, getTheme, listThemes, previewOf } from './themes.js'

const text = (value: unknown) => ({
  content: [
    {
      type: 'text' as const,
      text: typeof value === 'string' ? value : JSON.stringify(value, null, 2),
    },
  ],
})

function missing(message: string): CallToolResult {
  const result: CallToolResult = text(message)
  result.isError = true

  return result
}

/** Every tool only reads. */
const annotations = { readOnlyHint: true, openWorldHint: false }

export function createServer(content: TContent, siteUrl: string): McpServer {
  const server = new McpServer(
    { name: 'frontier', version: '0.0.0' },
    {
      instructions:
        'Documentation of Frontier, a theme-first React design system (@rayscale/frontier). ' +
        'Search or list before reading. Guidelines state how an interface behaves; a theme decides how it looks.',
    },
  )

  server.registerTool(
    'search_docs',
    {
      description: 'Search the guidelines, component pages, and documentation pages.',
      inputSchema: z.object({ query: z.string().max(200) }),
      annotations,
    },
    ({ query }) => text(searchDocs(content, query)),
  )

  server.registerTool(
    'list_guidelines',
    { description: 'List the design guidelines.', inputSchema: z.object({}), annotations },
    () => text(listGuidelines(content)),
  )

  server.registerTool(
    'get_guideline',
    {
      description: 'Read one guideline, by the id that list_guidelines or search_docs gives.',
      inputSchema: z.object({ id: z.string() }),
      annotations,
    },
    ({ id }) => {
      const body = getGuideline(content, id)

      return body ? text(body) : missing(`No guideline "${id}". Use list_guidelines.`)
    },
  )

  server.registerTool(
    'list_components',
    {
      description: 'List the components, optionally of one group such as fields or overlays.',
      inputSchema: z.object({ group: z.string().optional() }),
      annotations,
    },
    ({ group }) => text(listComponents(content, group)),
  )

  server.registerTool(
    'get_component',
    {
      description: 'Read the page of a component: usage, API, and accessibility. Lists its demos.',
      inputSchema: z.object({ name: z.string() }),
      annotations,
    },
    ({ name }) => {
      const found = findComponent(content, name)

      return found
        ? text(
            `# ${found.title}\n\n${found.description}\n\n${found.body}\n\nDemos: ${Object.keys(found.demos).join(', ') || 'none'}`,
          )
        : missing(`No component "${name}". Use list_components.`)
    },
  )

  server.registerTool(
    'get_demo',
    {
      description: 'Read the source of a demo of a component.',
      inputSchema: z.object({ component: z.string(), demo: z.string().default('default') }),
      annotations,
    },
    ({ component, demo }) => {
      const found = findComponent(content, component)
      const source = found?.demos[demo]

      return source
        ? text(source)
        : missing(
            found
              ? `Demos of ${found.title}: ${Object.keys(found.demos).join(', ') || 'none'}`
              : `No component "${component}". Use list_components.`,
          )
    },
  )

  server.registerTool(
    'get_page',
    {
      description: 'Read a documentation page, such as installation or theming.',
      inputSchema: z.object({ path: z.string() }),
      annotations,
    },
    ({ path }) => {
      const page = content.pages.find((item) => (item.path || 'index') === path)

      return page
        ? text(`# ${page.title}\n\n${page.body}`)
        : missing(`Pages: ${content.pages.map((item) => item.path || 'index').join(', ')}`)
    },
  )

  server.registerTool(
    'find_icon',
    {
      description: 'Find an icon by its name or by what it stands for.',
      inputSchema: z.object({ query: z.string().max(100) }),
      annotations,
    },
    ({ query }) => text(findIcons(content, query)),
  )

  server.registerTool(
    'search_demos',
    {
      description:
        'Find demos by what they build, such as "form validation". Read one with get_demo.',
      inputSchema: z.object({ query: z.string().max(200) }),
      annotations,
    },
    ({ query }) => text(searchDemos(content, query)),
  )

  server.registerTool(
    'get_install',
    {
      description: 'How to install the package, import its styles, and use components and themes.',
      inputSchema: z.object({ manager: z.enum(['pnpm', 'npm', 'yarn', 'bun']).default('pnpm') }),
      annotations,
    },
    ({ manager }) => text(installGuide(content, manager)),
  )

  server.registerTool(
    'get_review_checklist',
    {
      description: 'What to verify in an interface after writing it, from the guidelines.',
      inputSchema: z.object({ area: z.enum(checklistAreas).optional() }),
      annotations,
    },
    ({ area }) => text(reviewChecklist(area)),
  )

  server.registerTool(
    'list_themes',
    { description: 'List the themes of the catalogue.', inputSchema: z.object({}), annotations },
    () => text(listThemes()),
  )

  server.registerTool(
    'get_theme',
    {
      description: 'The stylesheet of a catalogue theme, with a link that opens it in the editor.',
      inputSchema: z.object({ name: z.string() }),
      annotations,
    },
    ({ name }) => {
      const theme = getTheme(name, content.tokens, siteUrl)

      return theme ? text(theme) : missing(`No theme "${name}". Use list_themes.`)
    },
  )

  server.registerTool(
    'create_theme',
    {
      description:
        'Build a theme stylesheet from a few choices. Returns the CSS, a preview link to show the person, and any problem left.',
      inputSchema: z.object({
        name: z.string().max(40),
        accent: z.string().max(20).optional().describe('Hex color, or a named accent'),
        font: z.string().max(60).optional().describe('Google Fonts family, system, serif, or mono'),
        corners: z.enum(answers.corners).optional(),
        density: z.enum(answers.density).optional(),
        shadows: z.enum(answers.shadows).optional(),
        motion: z.enum(answers.motion).optional(),
      }),
      annotations,
    },
    (request) => {
      try {
        return text(createTheme(request, content.tokens, siteUrl))
      } catch (error) {
        return missing(error instanceof Error ? error.message : String(error))
      }
    },
  )

  server.registerTool(
    'check_theme',
    {
      description:
        'Check a theme stylesheet: contrast in light and dark, and roles set in one mode only.',
      inputSchema: z.object({ css: z.string().max(20_000) }),
      annotations,
    },
    ({ css }) =>
      text({ problems: checkTheme(css, content.tokens), preview: previewOf(css, siteUrl) }),
  )

  return server
}
