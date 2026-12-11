# MCP mockup rendering

## Intent

Let an agent show a user a rendered, static UI mockup without asking them to create or configure a
project. The agent writes TSX using `@dotm4x/ui` and optional CSS; the MCP renders those sources
and returns an image the client can display.

## Goals

- Add a `render_mockup` MCP tool that accepts a TSX component and optional CSS, then returns a PNG
  image and concise render metadata.
- Render with the exact published `@dotm4x/ui` version described by the running MCP content, and
  report that version with the result so the source and image agree.
- Keep the tool easy for an agent to use: no project scaffold, local browser, or user-side setup.
- Reuse the library's real React components and styles.
- Keep the first implementation within Cloudflare Workers Free and Browser Run Free quotas; do not
  require Workers Paid or provision a separate service.

## Non-goals

- Generating the design or source code inside the MCP. The calling agent writes the TSX and CSS.
- Producing an interactive application, saving a project, or deploying the mockup.
- Loading arbitrary npm packages, external images, fonts, URLs, or other network resources.
- Replacing `check_code`; the caller may use it before rendering.
- Automatically upgrading to a paid plan or silently changing render providers when free quotas are
  exhausted.

## Anti-goals

- Do not execute caller-supplied code inside the MCP Worker.
- Do not allow mockup code to access secrets, the filesystem, internal services, or the network.
- Do not persist source code or rendered images after the request.
- Do not silently substitute a different library version or return a success-shaped placeholder image.

## Constraints

- `apps/mcp` is a Cloudflare Worker using `createMcpHandler`; it currently reads bundled
  documentation and exposes read-only tools.
- Use a Cloudflare Browser Run binding from the existing MCP Worker. Its screenshot/browser service
  accepts HTML and can be called without an API token from a Worker binding.
- Browser Run's Workers Free limits include 10 browser minutes per day, up to three concurrent
  browser sessions, and one new browser session every 20 seconds. Return an explicit tool error if
  Cloudflare rejects a render for a quota or rate limit; do not fall back to a billable plan.
- Workers Free allows 10 ms CPU per request. Keep the Worker to validation, HTML assembly, and
  orchestration; use the remote browser to transpile and execute TSX.
- The generated MCP content already contains the library version and component API. The new tool
  must use `content.version`, not an unpinned runtime lookup of npm `latest`.
- If `content.changes[0]?.version === 'unreleased'`, refuse the render with a clear error: the
  running MCP describes unpublished changes that a public CDN cannot reproduce. Never fall back to
  an older version.
- The package is public. Load only exact-version React, `@dotm4x/ui`, its stylesheet, and a
  transpiler from fixed public CDN URLs. Never send the caller's TSX or CSS to the CDN.
- Accept only a single TSX entry component and CSS. Restrict imports to `@dotm4x/ui`,
  `@dotm4x/ui/icons`, and `react`; disable dynamic imports and arbitrary module loading.
- Build the HTML with a strict Content Security Policy. The browser request interceptor may allow
  only the pinned runtime and style assets; block all other network requests, including CSS URLs,
  images, and `fetch`.
- Enforce source-size, output-dimension and execution-time limits, and a stricter render rate limit
  than ordinary documentation queries.
- Return MCP image content plus text metadata with the exact UI version, dimensions, and status.
  Return explicit errors on compile or render failure.

## Approaches

1. **Browser Run Free binding — selected.** The current MCP Worker composes an isolated render
   page and uses Cloudflare's hosted browser session to capture it. This avoids a separate server
   and Workers Paid, but has daily quotas and relies on a fixed, version-pinned public CDN for the
   library runtime.
2. **Workers Container renderer.** Use a Node/Playwright container to install and render the
   published package locally. This avoids the runtime CDN and offers more control, but requires
   Workers Paid and a separate service.
3. **Local-only renderer.** Run a browser on the developer's machine. This is free but does not
   deliver the user's no-setup experience.

## Behavior

The calling agent produces a single TSX component that uses supported `@dotm4x/ui` exports and
optional CSS. `render_mockup` validates the request and published version, then creates HTML with
the source safely embedded. A fresh Browser Run session loads the fixed, version-pinned UI modules
and stylesheet, transpiles the TSX in the browser, and renders it at a bounded viewport. A strict
request allowlist and Content Security Policy prevent the supplied code and CSS from reaching
arbitrary network addresses. The session closes after the PNG is captured.

The MCP returns an image block plus text metadata containing the exact UI version and image
dimensions. If the daily free quota is exhausted, the tool reports that explicitly and does not
switch to paid rendering. Compile errors, timeouts, and renderer failures never produce a blank or
stale image. The initial version supports static UI only.

## Component stylesheet resolution

The base `@dotm4x/ui/styles.css` asset supplies tokens and global rules, but the raw ESM CDN response
does not load the package's per-component CSS imports. The first live Browser Run render confirmed
that a `Button` mounted but appeared with native browser styling.

The renderer should selectively load official component styles for named `@dotm4x/ui` imports. A
build-generated manifest will map public `@dotm4x/ui` component exports and `@dotm4x/ui/icons`
exports to their published `dist/**/*.css` assets, including styles of transitive dependencies and
icon primitives. The browser validates the TSX imports, selects only the corresponding manifest
entries, and adds exact-version stylesheet links before rendering. Namespace imports load the full
manifest for their own import source because their component use cannot be known from static imports
alone. The request interceptor must continue to allow only exact URLs constructed from this manifest
and `content.version`; it must not accept arbitrary package paths. This keeps the user-provided
TSX/CSS off the CDN and avoids a package-wide stylesheet download for ordinary named imports.

The acceptance check is a real local Browser Run render with a styled `Button` and caller CSS,
returning a valid 1440 × 900 PNG. The check remains local and does not deploy the Worker or publish
the UI package.

## Resolution

The approved implementation plan records the selected source limits, viewport, deadline, rate
limits, pinned browser dependencies, request allowlist, and test coverage. No design decisions
remain open.

## Approval

The user approved the free Browser Run approach after reviewing its quotas and CDN tradeoff. The
implementation follows this design: it renders TSX in a fresh Browser Run session, uses
exact-version dependencies, applies strict network restrictions, and reports quota errors
explicitly.
