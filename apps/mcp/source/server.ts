import type { BrowserWorker } from '@cloudflare/puppeteer'
import { type CallToolResult, McpServer } from '@modelcontextprotocol/server'
import { z } from 'zod'

import { adviceFor, checkCode } from './check-code.js'
import type { Content } from './content.js'
import type { RateLimiter } from './guard.js'
import { checklistAreas, installGuide, reviewChecklist } from './guides.js'
import { MockupRenderError, renderMockup } from './mockups.js'
import {
  findComponent,
  findIcons,
  getChanges,
  getGuideline,
  getProps,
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

interface MockupOptions {
  browser: BrowserWorker
  limiter: RateLimiter
  clientIp: string
}

function encodeBase64(bytes: Uint8Array): string {
  let binary = ''
  const chunkSize = 32 * 1024

  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize))
  }

  return btoa(binary)
}

/**
 * Notes a search that found nothing, to know what is missing. Only the words, cut short, and
 * nothing about who asked.
 */
function found<TResult>(tool: string, query: string, results: TResult[]): TResult[] {
  if (results.length === 0) {
    console.log(JSON.stringify({ event: 'empty_search', tool, query: query.slice(0, 80) }))
  }

  return results
}

export function createServer(
  content: Content,
  siteUrl: string,
  mockupOptions: MockupOptions,
): McpServer {
  // The content comes from the repository, which may be ahead of what npm has.
  const described =
    content.changes[0]?.version === 'unreleased'
      ? `${content.version} plus changes not released yet`
      : content.version

  const server = new McpServer(
    {
      name: 'dotm4x-ui',
      version: content.version,
      icons: [{ src: `${siteUrl}/icon.svg`, mimeType: 'image/svg+xml', sizes: ['any'] }],
    },
    {
      instructions:
        'Documentation of dotm4x/ui, a theme-first React design system (@dotm4x/ui). ' +
        'Search or list before reading. Guidelines state how an interface behaves; a theme decides how it looks. ' +
        `This describes version ${described}. After writing code, run check_code on it.`,
    },
  )

  server.registerTool(
    'search_docs',
    {
      description: 'Search the guidelines, component pages, and documentation pages.',
      inputSchema: z.object({ query: z.string().max(200) }),
      annotations,
    },
    ({ query }) => text(found('search_docs', query, searchDocs(content, query))),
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
    ({ query }) => text(found('find_icon', query, findIcons(content, query))),
  )

  server.registerTool(
    'search_demos',
    {
      description:
        'Find demos by what they build, such as "form validation". Read one with get_demo.',
      inputSchema: z.object({ query: z.string().max(200) }),
      annotations,
    },
    ({ query }) => text(found('search_demos', query, searchDemos(content, query))),
  )

  server.registerTool(
    'check_code',
    {
      description:
        'Check code against the current API: imports, parts, props, and values that do not exist, with the release notes that explain them. It also advises on practices: layout components instead of flex or grid, components instead of native elements, tokens instead of fixed values. Run it on code you write or migrate.',
      inputSchema: z.object({ code: z.string().max(40_000) }),
      annotations,
    },
    ({ code }) => {
      const problems = checkCode(content, code)

      return text({
        version: described,
        problems,
        advice: adviceFor(content, code),
        note: 'Only what can be read from the text is checked. Type-check the project too. `problems` do not work; `advice` works but the library has a better way.',
      })
    },
  )

  server.registerTool(
    'get_props',
    {
      description: 'The props of a component and its parts, read from its types.',
      inputSchema: z.object({ component: z.string() }),
      annotations,
    },
    ({ component }) => {
      const props = getProps(content, component)

      return props ? text(props) : missing(`No component "${component}". Use list_components.`)
    },
  )

  server.registerTool(
    'get_changes',
    {
      description:
        'What changed, to migrate between versions: everything after `since`, or the latest changes.',
      inputSchema: z.object({ since: z.string().optional() }),
      annotations,
    },
    ({ since }) => {
      const changes = getChanges(content, since)

      return changes
        ? text(changes)
        : missing(`Versions: ${content.changes.map((item) => item.version).join(', ')}`)
    },
  )

  server.registerTool(
    'list_blocks',
    {
      description: 'List pieces of products built with the components, such as a sign in card.',
      inputSchema: z.object({}),
      annotations,
    },
    () => text(content.blocks.map(({ title, description }) => ({ title, description }))),
  )

  server.registerTool(
    'get_block',
    {
      description: 'The code of a block, by the title list_blocks gives.',
      inputSchema: z.object({ title: z.string() }),
      annotations,
    },
    ({ title }) => {
      const block = content.blocks.find((item) => item.title.toLowerCase() === title.toLowerCase())

      return block
        ? text(block.code)
        : missing(`Blocks: ${content.blocks.map((item) => item.title).join(', ')}`)
    },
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

  server.registerTool(
    'render_mockup',
    {
      description:
        'Render a static TSX mockup using the published @dotm4x/ui version and return a PNG image.',
      inputSchema: z.object({
        tsx: z.string().max(32_768),
        css: z.string().max(16_384).optional(),
      }),
      annotations,
    },
    async ({ tsx, css }) => {
      if (content.changes[0]?.version === 'unreleased') {
        return missing(
          'Mockup rendering is unavailable while the current UI changes are unreleased.',
        )
      }

      const { browser, limiter, clientIp } = mockupOptions
      const { success } = await limiter.limit({ key: clientIp })

      if (!success) {
        return missing('Mockup render limit reached. Try again in a minute.')
      }

      try {
        const mockupInput = css === undefined ? { tsx } : { tsx, css }
        const image = await renderMockup(mockupInput, content.version, browser)

        return {
          content: [
            {
              type: 'image',
              data: encodeBase64(image.data),
              mimeType: image.mimeType,
            },
            {
              type: 'text',
              text: `Rendered @dotm4x/ui ${image.version} at ${String(image.width)} × ${String(image.height)}.`,
            },
          ],
        }
      } catch (error) {
        const message =
          error instanceof MockupRenderError
            ? {
                quota: 'Browser Run quota reached. Try again later.',
                timeout: 'Mockup rendering timed out.',
                render: 'The mockup could not be rendered.',
              }[error.code]
            : 'Mockup rendering failed.'

        return missing(message)
      }
    },
  )

  return server
}
