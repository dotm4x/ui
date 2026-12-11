import type { BrowserWorker } from '@cloudflare/puppeteer'
import { createMcpHandler } from 'agents/mcp/server'

import generated from './content.generated.json'
import type { Content } from './content.js'
import { type RateLimiter, refusal } from './guard.js'
import { createServer } from './server.js'

const content: Content = generated

interface Env {
  /** Where the site runs, for the preview links. */
  siteUrl: string
  /** The exact path the server answers at. */
  mcpPath: string
  BROWSER: BrowserWorker
  mockupLimiter: RateLimiter
  limiter?: RateLimiter
}

type Handler = ReturnType<typeof createMcpHandler>

export default {
  async fetch(request: Request, env: Env, context: Parameters<Handler>[2]): Promise<Response> {
    if (new URL(request.url).pathname !== env.mcpPath) {
      return new Response(`The dotm4x/ui MCP server is at ${env.mcpPath}.`, { status: 404 })
    }

    const refused = await refusal(request, env.limiter)

    if (refused) {
      return refused
    }

    // A fresh server for every request: nothing is kept between them.
    const handler = createMcpHandler(
      () =>
        createServer(content, env.siteUrl, {
          browser: env.BROWSER,
          limiter: env.mockupLimiter,
          clientIp: request.headers.get('cf-connecting-ip') ?? 'unknown',
        }),
      { route: env.mcpPath },
    )

    return handler(request, env, context)
  },
}
