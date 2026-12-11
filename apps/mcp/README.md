# dotm4x/ui MCP

An MCP server for the dotm4x/ui documentation, guidelines, components, and icons. It can also render
static TSX/CSS mockups with the published UI package and return a PNG; it does not modify repository
state or persist mockup source or images.

```bash
pnpm --filter @dotm4x/ui-mcp dev
```

It listens on `http://localhost:8787/mcp`. Point a client at it:

```json
{ "mcpServers": { "dotm4x-ui": { "type": "http", "url": "http://localhost:8787/mcp" } } }
```

The content is gathered from the repository when the server starts (`pnpm generate`); restart it
after changing documentation.

Tools: `search_docs`, `list_guidelines`, `get_guideline`, `list_components`, `get_component`,
`get_demo`, `search_demos`, `get_page`, `find_icon`, `get_install`, `get_review_checklist`,
`list_themes`, `get_theme`, `create_theme`, `check_theme`, `check_code`, `get_props`,
`get_changes`, `list_blocks`, `get_block`, `render_mockup`.

`check_code` also advises on practices: the layout components instead of flex or grid, the components
instead of native elements, and tokens instead of fixed values. `check_code` and `get_props` read the API from the types of the library, and the release notes from
its changelog and pending changesets, so nothing has to be written by hand for a new version. A
search that finds nothing is logged with its words only, to know what is missing; read it with
`wrangler tail`. Questions that must keep working are in `tests/questions.test.ts`.

The theme tools use `@dotm4x/ui-themes`, as the editor of the site does, so they agree. Preview links point at `siteUrl`, set in `wrangler.jsonc`.

## Rendering mockups

`render_mockup` accepts one TSX component with a default export and optional CSS. The MCP renders
it with the exact published `@dotm4x/ui` version described by its content, at 1440 × 900, and
returns a PNG with version and dimension metadata. It refuses to render while the content has
unreleased changes, rather than showing an older package version.

Only imports from `@dotm4x/ui`, `@dotm4x/ui/icons`, and `react` are supported. The browser loads
the UI stylesheet and pinned runtime assets: React and React DOM 19.3.1, Babel Standalone 8.1.6,
and Geist and Geist Mono 5.3.0. Caller source is never sent to a CDN. CSS `@import`, `url()`,
external images, and other network requests are blocked. TSX is limited to 32 KiB and CSS to
16 KiB, measured in UTF-8 bytes.

Each render uses a fresh Cloudflare Browser Run session with a 15-second timeout. Browser Run Free
allows 10 browser minutes per day, three concurrent sessions, and one new session every 20 seconds;
this MCP also limits each client IP to three renders per minute. Quota and rate-limit failures are
reported explicitly. The MCP does not retry through a paid service, and it does not persist the
source or screenshot.

Run the local Worker with `pnpm --filter @dotm4x/ui-mcp dev`; it serves the existing
`http://localhost:8787/mcp` endpoint. Automated renderer tests mock the Browser Run binding, so
they do not consume the hosted browser quota.

## Deployment

The `ui-mcp` Worker answers at `ui.dotm4x.com/mcp`. It is connected to this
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
