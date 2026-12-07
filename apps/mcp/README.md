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
`list_themes`, `get_theme`, `create_theme`, `check_theme`, `check_code`, `get_props`,
`get_changes`, `list_blocks`, `get_block`.

`check_code` and `get_props` read the API from the types of the library, and the release notes from
its changelog and pending changesets, so nothing has to be written by hand for a new version. A
search that finds nothing is logged with its words only, to know what is missing; read it with
`wrangler tail`. Questions that must keep working are in `tests/questions.test.ts`.

The theme tools use `@frontier/themes`, as the editor of the site does, so they agree. Preview links point at `siteUrl`, set in `wrangler.jsonc`.

## Deployment

The `frontier-mcp` Worker answers at `rayscale.online/frontier/mcp`. It is connected to this
repository with Workers Builds, so a push to `main` builds and deploys it, with no token kept in
GitHub. Its content comes from the repository, so merge to `main` only what is being released.

| Setting        | Value                                                                                     |
| -------------- | ----------------------------------------------------------------------------------------- |
| Branch         | `main`, with builds for other branches off                                                |
| Root directory | `/apps/mcp`                                                                               |
| Build command  | `pnpm run generate`                                                                       |
| Deploy command | `npx wrangler deploy --env production`                                                    |
| Watch paths    | `apps/mcp/*`, `apps/site/documentation/*`, `packages/*`, `.changeset/*`, `pnpm-lock.yaml` |
| Variables      | `NODE_VERSION=22`, `PNPM_VERSION=12.18.0`                                                 |
