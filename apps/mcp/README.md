# Frontier MCP

An MCP server over the Frontier documentation, guidelines, components, and icons. It only reads.

```bash
pnpm --filter @frontier/mcp dev
```

It listens on `http://localhost:8787/mcp`. Point a client at it:

```json
{ "mcpServers": { "frontier": { "type": "http", "url": "http://localhost:8787/mcp" } } }
```

The content is gathered from the repository when the server starts (`pnpm generate`); restart it
after changing documentation.

Tools: `search_docs`, `list_guidelines`, `get_guideline`, `list_components`, `get_component`,
`get_demo`, `search_demos`, `get_page`, `find_icon`, `get_install`, `get_review_checklist`,
`list_themes`, `get_theme`, `create_theme`, `check_theme`.

The theme tools use `@frontier/themes`, as the editor of the site does, so they agree. Preview links point at `siteUrl`, set in `wrangler.jsonc`.
