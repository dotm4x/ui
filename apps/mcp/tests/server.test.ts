import type { BrowserWorker } from '@cloudflare/puppeteer'
import type { CallToolResult } from '@modelcontextprotocol/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import generated from '../source/content.generated.json'
import type { Content } from '../source/content.js'
import type { RateLimiter } from '../source/guard.js'
import { type MockupImage, MockupRenderError, renderMockup } from '../source/mockups.js'
import { createServer } from '../source/server.js'

interface MockupInput {
  tsx: string
  css?: string
}

type ToolHandler = (input: MockupInput) => Promise<CallToolResult>

const captured = vi.hoisted(() => ({
  tools: new Map<string, { handler: ToolHandler }>(),
  renderer: vi.fn(),
  MockupRenderError: class extends Error {
    public readonly code: 'quota' | 'timeout' | 'render'

    public constructor(code: 'quota' | 'timeout' | 'render', message: string) {
      super(message)
      this.code = code
    }
  },
}))

vi.mock('@modelcontextprotocol/server', () => ({
  McpServer: class {
    public registerTool(name: string, _config: unknown, handler: ToolHandler): void {
      captured.tools.set(name, { handler })
    }
  },
}))

vi.mock('../source/mockups.js', () => ({
  MockupRenderError: captured.MockupRenderError,
  renderMockup: captured.renderer,
}))

const image: MockupImage = {
  data: new Uint8Array([0x89, 0x50, 0x4e, 0x47]),
  mimeType: 'image/png',
  version: generated.version,
  width: 1440,
  height: 900,
}

const publishedContent: Content = {
  ...generated,
  changes: generated.changes.filter(({ version }) => version !== 'unreleased'),
}

const input: MockupInput = { tsx: 'export default function Mockup() { return null }' }

function getMockupHandler(): ToolHandler {
  const tool = captured.tools.get('render_mockup')

  if (!tool) {
    throw new Error('render_mockup was not registered')
  }

  return tool.handler
}

function createServerOptions(limiter: RateLimiter, browser: BrowserWorker) {
  return { browser, limiter, clientIp: '192.0.2.1' }
}

describe('render_mockup tool', () => {
  beforeEach(() => {
    captured.tools.clear()
    captured.renderer.mockReset().mockResolvedValue(image)
  })

  it('returns an image and version metadata after a limited render', async () => {
    const limiter = { limit: vi.fn().mockResolvedValue({ success: true }) }
    const browser: BrowserWorker = { fetch }
    createServer(publishedContent, 'https://ui.dotm4x.com', createServerOptions(limiter, browser))

    const result = await getMockupHandler()(input)

    expect(limiter.limit).toHaveBeenCalledWith({ key: '192.0.2.1' })
    expect(renderMockup).toHaveBeenCalledWith(input, publishedContent.version, browser)
    const [imageBlock, metadataBlock] = result.content

    expect(imageBlock?.type).toBe('image')

    if (imageBlock?.type !== 'image') {
      throw new Error('render_mockup did not return an image block')
    }

    expect(imageBlock.data).toBe('iVBORw==')
    expect(imageBlock.mimeType).toBe('image/png')
    expect(metadataBlock?.type).toBe('text')

    if (metadataBlock?.type !== 'text') {
      throw new Error('render_mockup did not return metadata')
    }

    expect(metadataBlock.text).toContain(publishedContent.version)
  })

  it('refuses unreleased content before rate limiting or rendering', async () => {
    const limiter = { limit: vi.fn().mockResolvedValue({ success: true }) }
    const browser: BrowserWorker = { fetch }
    const content: Content = { ...generated, changes: [{ version: 'unreleased', notes: [] }] }
    createServer(content, 'https://ui.dotm4x.com', createServerOptions(limiter, browser))

    const result = await getMockupHandler()(input)

    expect(result.isError).toBe(true)
    expect(limiter.limit).not.toHaveBeenCalled()
    expect(renderMockup).not.toHaveBeenCalled()
  })

  it('returns a tool error and skips rendering when the client rate limit is exhausted', async () => {
    const limiter = { limit: vi.fn().mockResolvedValue({ success: false }) }
    const browser: BrowserWorker = { fetch }
    createServer(publishedContent, 'https://ui.dotm4x.com', createServerOptions(limiter, browser))

    const result = await getMockupHandler()(input)

    expect(result.isError).toBe(true)
    expect(limiter.limit).toHaveBeenCalledWith({ key: '192.0.2.1' })
    expect(renderMockup).not.toHaveBeenCalled()
  })

  it('maps renderer failures to clear errors without exposing internal details', async () => {
    const limiter = { limit: vi.fn().mockResolvedValue({ success: true }) }
    const browser: BrowserWorker = { fetch }
    captured.renderer.mockRejectedValue(
      new MockupRenderError('quota', 'Browser Run daily quota exceeded with internal details'),
    )
    createServer(publishedContent, 'https://ui.dotm4x.com', createServerOptions(limiter, browser))

    const result = await getMockupHandler()(input)
    const [errorBlock] = result.content

    expect(result.isError).toBe(true)
    expect(errorBlock?.type).toBe('text')

    if (errorBlock?.type !== 'text') {
      throw new Error('render_mockup did not return an error message')
    }

    expect(errorBlock.text).toBe('Browser Run quota reached. Try again later.')
  })
})
