import { createMcpHandler } from 'agents/mcp/server'

import generated from './content.generated.json'
import type { TContent } from './content.js'
import { createServer } from './server.js'

const content: TContent = generated

interface TEnv {
  /** Where the site runs, for the preview links. */
  siteUrl: string
}

type THandler = ReturnType<typeof createMcpHandler>

export default {
  fetch(
    request: Request,
    env: TEnv,
    context: Parameters<THandler>[2],
  ): Response | Promise<Response> {
    if (new URL(request.url).pathname !== '/mcp') {
      return new Response('The Frontier MCP server is at /mcp.', { status: 404 })
    }

    // A fresh server for every request: nothing is kept between them.
    const handler = createMcpHandler(() => createServer(content, env.siteUrl))

    return handler(request, env, context)
  },
}
