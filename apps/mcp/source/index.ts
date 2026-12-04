import { createMcpHandler } from 'agents/mcp/server'

import generated from './content.generated.json'
import type { TContent } from './content.js'
import { refusal, type TRateLimiter } from './guard.js'
import { createServer } from './server.js'

const content: TContent = generated

interface TEnv {
  /** Where the site runs, for the preview links. */
  siteUrl: string
  /** The exact path the server answers at. */
  mcpPath: string
  limiter?: TRateLimiter
}

type THandler = ReturnType<typeof createMcpHandler>

export default {
  async fetch(request: Request, env: TEnv, context: Parameters<THandler>[2]): Promise<Response> {
    if (new URL(request.url).pathname !== env.mcpPath) {
      return new Response(`The Frontier MCP server is at ${env.mcpPath}.`, { status: 404 })
    }

    const refused = await refusal(request, env.limiter)

    if (refused) {
      return refused
    }

    // A fresh server for every request: nothing is kept between them.
    const handler = createMcpHandler(() => createServer(content, env.siteUrl), {
      route: env.mcpPath,
    })

    return handler(request, env, context)
  },
}
