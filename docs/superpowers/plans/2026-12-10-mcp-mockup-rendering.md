# MCP Mockup Rendering Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let an agent submit static TSX and CSS using `@dotm4x/ui` and receive a rendered PNG through the MCP, without requiring the user to configure a project.

**Architecture:** Extend the existing MCP Worker with a `render_mockup` tool and a Cloudflare Browser Run binding. The Worker checks byte limits and embeds the source in a constrained HTML page; a fresh remote browser session loads pinned public runtime assets, validates and transpiles the TSX, then captures the PNG. The Worker returns MCP image content and exact-version metadata.

**Tech Stack:** Node.js 22, pnpm 12.18.0, Cloudflare Workers Free, Browser Run Free, `@cloudflare/puppeteer` 2.0.1, Babel Standalone 8.1.6, React and React DOM 19.3.1, `@dotm4x/ui`, Zod, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-10-mcp-mockup-rendering-design.md`

## Global Constraints

- The MCP Worker must never execute caller-supplied TSX; static module validation, transpilation, and UI execution happen only in a fresh Browser Run page. The Worker only checks byte limits and assembles the request.
- Accept one TSX entry component with a default export and optional CSS.
- Render only the exact published `content.version`; if `content.changes[0]?.version === 'unreleased'`, return a clear tool error without launching a browser.
- Pin React and React DOM to 19.3.1, Babel Standalone to 8.1.6, and `@fontsource-variable/geist` and `@fontsource-variable/geist-mono` to 5.3.0. Resolve `@dotm4x/ui` from the exact published `content.version`, never `latest`.
- Source limits are 32 KiB TSX and 16 KiB CSS, measured as UTF-8 bytes.
- Use a fixed 1440 × 900 viewport and a 15-second end-to-end deadline covering Browser Run launch,
  page setup, rendering, capture, and cleanup.
- Never send caller TSX or CSS to a CDN. Only load pinned public runtime packages and the UI stylesheet; block all other browser network requests.
- Generate manifests mapping public `@dotm4x/ui` and `@dotm4x/ui/icons` exports to their transitive `dist/**/*.css` assets; load only exact-version assets selected from validated imports, or the matching manifest for namespace imports.
- Use Babel from `https://cdn.jsdelivr.net/npm/@babel/standalone@8.1.6/babel.min.js`; use `esm.sh` with `bundle` for `@dotm4x/ui@<content.version>` and `@dotm4x/ui/icons@<content.version>`, externalizing only React and React DOM. Map `react`, `react/jsx-runtime`, `react-dom`, and `react-dom/client` to exact React and React DOM 19.3.1 URLs. Load the UI stylesheet and Geist/Geist Mono 5.3.0 stylesheets from exact jsDelivr package paths.
- Use a nonce-based `script-src` with no `unsafe-eval`; execute Babel's output through a nonce-bearing script element, not `eval` or `new Function`. Set `connect-src` and `form-action` to `'none'`; verify CSP and request interception together block all non-allowlisted network access.
- Use a strict Content Security Policy, a fresh Browser Run session per render, no secrets or cookies in that session, and no persistence of source or screenshots.
- Limit renders to 3 per client IP per minute. Respect Browser Run Free limits: 10 browser minutes per day, 3 concurrent sessions, and one new browser session every 20 seconds.
- If Browser Run rejects work due to quota or rate limits, return an explicit MCP error. Do not retry through a paid service or enable paid resources.
- Return a PNG image block plus text metadata containing the exact UI version and dimensions. Never return blank or stale images as success.

## Review Focus

- **Unreleased or mismatched UI version:** refuse before starting a browser session; test with a renderer spy that must not be called.
- **Untrusted TSX, imports, or CSS:** reject unsupported imports and block arbitrary network requests; test malicious imports, dynamic imports, script terminators, `@import`, and `url()`.
- **Oversized or multibyte TSX/CSS:** count UTF-8 bytes and reject input over its exact limit; test both boundaries.
- **Compile errors, runtime exceptions, and timeouts:** return explicit errors and no image; test
  setup, rendering, capture, and cleanup deadline failures.
- **Browser Run quota errors and cross-request state:** return a clear quota error and close each session after capture; test failed acquisition and guaranteed browser cleanup.
- **Component and icon CSS imports:** load the stylesheet for the original named export before rendering; test aliases, type-only imports, transitive styles, namespace imports, and exact-URL request filtering in Task 4.

---

### Task 1: Build the constrained mockup document and browser renderer

**Files:**

- Modify: `apps/mcp/package.json`
- Create: `apps/mcp/source/mockups.ts`
- Test: `apps/mcp/tests/mockups.test.ts`

**Interfaces:**

- Consumes: `{ tsx: string, css?: string }`, the published version from `Content.version`, and the Cloudflare `BROWSER` binding.
- Produces: `renderMockup(input: MockupInput, contentVersion: string, browser: BrowserWorker): Promise<MockupImage>`, where `MockupImage` contains PNG bytes, MIME type `image/png`, version, width, and height.
- The Browser Run page loads React and React DOM 19.3.1, Geist and Geist Mono 5.3.0, and `@dotm4x/ui@<content.version>` from fixed CDN URLs, plus Babel Standalone 8.1.6. The caller's source is embedded in the HTML sent to Cloudflare Browser Run and is never part of a CDN URL or request.

- [x] **Step 1: Add Babel Standalone for the browser-validator tests and write failing tests**

  Add `@babel/standalone` 8.1.6 as a dev dependency and update the lockfile. In `mockups.test.ts`, test `buildMockupHtml`, `validateMockupInput`, and `validateSourceImports`: a valid default-export component produces a 1440 × 900 document with pinned React, React DOM, UI, Geist fonts, stylesheet, and Babel URLs; `</script>` in TSX or `</style>` in CSS cannot escape its data container; imports outside `@dotm4x/ui`, `@dotm4x/ui/icons`, and `react` and all dynamic imports are rejected by the Babel AST validator; CSS `@import`, CSS `url()`, TSX over 32 KiB, and CSS over 16 KiB by UTF-8 byte length are rejected, with exact byte-limit inputs accepted. Test the same import validator that is serialized into the browser page, and assert the CSP contains no `unsafe-eval` and disables `connect-src`.

- [x] **Step 2: Run the targeted test and verify it fails**

  Run: `pnpm --filter @dotm4x/ui-mcp exec vitest run tests/mockups.test.ts`
  Expected: FAIL because the input validator and document builder do not exist.

- [x] **Step 3: Implement safe input validation and HTML assembly**

  Add `validateMockupInput(tsx, css): void`, `validateSourceImports(tsx, babel): void`, and `buildMockupHtml(input, version): string` in `source/mockups.ts`. `validateMockupInput` counts UTF-8 bytes and rejects external CSS references. Serialize `validateSourceImports` into the browser page so Babel's AST checks static imports and rejects dynamic imports before transpilation. Escape `<` in JSON-serialized TSX/CSS before embedding them in script content, use a unique CSP nonce, include the pinned import map, UI stylesheet, and exact Geist font stylesheets, and transpile the default TSX component inside the browser with Babel Standalone 8.1.6. Run compiled output from a nonce-bearing script element, never with `eval` or `new Function`; mount it with React and React DOM 19.3.1. The Worker only validates byte limits and assembles strings; it does not parse, transpile, or execute caller code.

- [x] **Step 4: Add failing tests for Browser Run rendering**

  Add `@cloudflare/puppeteer` 2.0.1 as a runtime dependency and update the lockfile so Vitest can resolve the module being mocked. Extend `mockups.test.ts` with a mocked Puppeteer browser binding. Verify successful capture returns PNG bytes and dimensions; only fixed CDN resource URLs pass request interception; all other requests are aborted; a compile/runtime error or a 15-second timeout returns an explicit failure; Browser Run quota rejection is surfaced; and the browser session closes after both success and failure.

- [x] **Step 5: Implement the Browser Run adapter**

  Implement `renderMockup` to launch the `BROWSER` binding, open a fresh page, enable request interception, set the generated HTML, wait for the mockup-ready marker, and capture a PNG at 1440 × 900. Always close the browser in `finally`. Validate the PNG signature and cap the response at 4 MiB.

- [x] **Step 6: Run mockup tests and MCP typecheck**

  Run: `pnpm --filter @dotm4x/ui-mcp exec vitest run tests/mockups.test.ts && pnpm --filter @dotm4x/ui-mcp typecheck`
  Expected: all mockup tests pass and TypeScript exits successfully.

- [x] **Step 7: Commit the renderer logic**

  ```bash
  git add apps/mcp/package.json apps/mcp/source/mockups.ts apps/mcp/tests/mockups.test.ts pnpm-lock.yaml
  git commit -m "feat(mcp): render isolated UI mockups"
  ```

### Task 2: Register the MCP tool and enforce release and quota rules

**Files:**

- Modify: `apps/mcp/source/server.ts`
- Modify: `apps/mcp/source/index.ts`
- Modify: `apps/mcp/wrangler.jsonc`
- Test: `apps/mcp/tests/server.test.ts`

**Interfaces:**

- Consumes: `renderMockup(input, options)` from Task 1.
- Produces: `createServer(content, siteUrl, { browser, limiter, clientIp })` registers `render_mockup` with input `{ tsx: string, css?: string }`, returning an image content block and text metadata. Rendering is read-only and creates no persistent resource.
- Adds required Cloudflare `BROWSER` and `mockupLimiter` bindings to `wrangler.jsonc`; `index.ts` passes those bindings and the requesting IP into the per-request MCP server instance.

- [x] **Step 1: Write failing tool-handler and quota tests**

  In `server.test.ts`, verify the render-tool handler returns an MCP image block on success; refuses when `content.changes[0]?.version === 'unreleased'` without launching Browser Run; passes the exact `content.version`; and returns `isError: true` when the per-IP limiter rejects the call.

  Verify the `mockupLimiter` is called with the requesting IP, allows a render when it accepts, and returns an MCP error without launching Browser Run when it rejects.

- [x] **Step 2: Run the targeted tests and verify they fail**

  Run: `pnpm --filter @dotm4x/ui-mcp exec vitest run tests/server.test.ts`
  Expected: FAIL because `render_mockup` and the mockup-specific limiter are not implemented.

- [x] **Step 3: Register `render_mockup` and implement release gating**

  In `server.ts`, add an options argument to `createServer` for the Browser Run binding, mockup limiter, and client IP. Register the tool with Zod limits of 32,768 characters for TSX and 16,384 for CSS; `mockups.ts` remains responsible for strict UTF-8 byte limits. Before rate limiting or launching Browser Run, refuse if the content has unreleased changes. Return image data as base64 MCP image content plus text containing version and dimensions. Map compile, timeout, quota, and unexpected renderer failures to explicit `CallToolResult` errors without returning internal exception details.

- [x] **Step 4: Wire the Cloudflare binding and per-IP limit**

  In `index.ts`, add required `BROWSER` and `mockupLimiter` environment bindings and pass them plus the request's `cf-connecting-ip` to `createServer`. Add the Browser Run binding and a separate 3-per-minute rate limit to `wrangler.jsonc`, for both default and production environments. Keep the existing general 120-per-minute limiter. Do not add a renderer URL, bearer token, container, or paid-plan config.

- [x] **Step 5: Run targeted MCP tests and typecheck**

  Run: `pnpm --filter @dotm4x/ui-mcp exec vitest run tests/server.test.ts && pnpm --filter @dotm4x/ui-mcp typecheck`
  Expected: all targeted tests pass and TypeScript exits successfully.

- [x] **Step 6: Commit the MCP tool integration**

  ```bash
  git add apps/mcp/source apps/mcp/tests apps/mcp/wrangler.jsonc
  git commit -m "feat(mcp): expose mockup rendering tool"
  ```

### Task 3: Document limits and verify the end-to-end flow

**Files:**

- Modify: `apps/mcp/README.md`

**Interfaces:**

- Consumes: the `render_mockup` tool and Browser Run Free binding from Tasks 1 and 2.
- Produces: documented tool behavior, supported imports, pinned runtime dependencies, free quota limits, and local verification steps.

- [x] **Step 1: Document the user and maintainer experience**

  Update the MCP tool list. Explain that the calling agent supplies TSX/CSS, the MCP renders with the current published UI version, unreleased changes are refused, only allowlisted imports and pinned CDN assets are supported, and quota failures do not trigger paid usage. Document Browser Run Free limits (10 browser minutes/day, three concurrent sessions, and one new browser session every 20 seconds), local `wrangler dev` startup, and that automated renderer tests use a mocked Browser Run binding rather than consuming the hosted quota.

- [x] **Step 2: Run the MCP suite and workspace checks**

  Run:

  ```sh
  pnpm --filter @dotm4x/ui-mcp test
  pnpm --filter @dotm4x/ui-mcp typecheck
  pnpm lint
  pnpm format:check
  pnpm typecheck
  ```

  Expected: all MCP tests, typecheck, lint, and formatting pass. Start `pnpm --filter @dotm4x/ui-mcp dev` and verify the existing MCP endpoint starts and serves its tool list; the automated mock-browser tests cover rendering without consuming Browser Run quota.

- [x] **Step 3: Commit the documentation**

  ```bash
  git add apps/mcp/README.md
  git commit -m "docs(mcp): document free mockup rendering"
  ```

### Task 4: Load only the official CSS for imported components

**Files:**

- Create: `apps/mcp/scripts/generate-ui-styles.mjs`
- Create: `apps/mcp/source/ui-styles.generated.json` (generated)
- Modify: `apps/mcp/package.json`
- Modify: `apps/mcp/source/mockups.ts`
- Test: `apps/mcp/tests/mockups.test.ts`

**Interfaces:**

- Consumes: the UI package export graph and CSS imports under `packages/ui/source/components` and
  `packages/ui/source/icons`.
- Produces: `uiComponentStyles` and `uiIconStyles`, each a
  `Readonly<Record<string, readonly string[]>>`, plus `uiStylePaths: readonly string[]` in the
  generated JSON manifest. Update
  `validateSourceImports(tsx, babel, componentStyles, iconStyles): string[]` to return selected
  relative asset paths for named imports, including transitive dependencies.

- [x] **Step 1: Write failing tests for component stylesheet selection**

  Test that `Button` resolves to `components/actions/button/button.css` and `Check` resolves to
  `icons/primitives/icon/icon.css`; aliased imports use their original export name, type-only imports
  add no styles, a component with transitive styled dependencies includes each unique stylesheet
  once, and namespace imports return all styles for their own import source. Test that an exact
  generated CSS URL is allowed while an unlisted path, query string, or lookalike origin is aborted.
  Test that the generated browser bootstrap waits for selected stylesheets before mounting.

- [x] **Step 2: Run the targeted tests and verify they fail**

  Run: `pnpm --filter @dotm4x/ui-mcp exec vitest run tests/mockups.test.ts`
  Expected: FAIL because the stylesheet manifest and selection behavior do not exist.

- [x] **Step 3: Generate the export-to-styles manifest**

  Implement `apps/mcp/scripts/generate-ui-styles.mjs` to traverse the public component and icon
  export graphs from `packages/ui/source/components/index.ts` and
  `packages/ui/source/icons/index.ts`, follow relative module dependencies under the UI source root,
  and collect each exported value's transitive CSS imports. Emit sorted, deduplicated component and
  icon style mappings in `apps/mcp/source/ui-styles.generated.json`. Update the MCP `generate` script
  to run this generator before tests, typechecks, dev, and deploy. Fail generation on unresolved
  relative exports, so new UI exports cannot silently lose styles.

- [x] **Step 4: Select and load exact-version styles in the browser**

  Extend the serialized `validateSourceImports` function to return paths for imported named exports
  from `@dotm4x/ui` and `@dotm4x/ui/icons`, using original names for aliases, skipping type-only
  imports, and returning all styles for the matching namespace import. Embed both manifests in the
  generated HTML, create exact-version stylesheet links only for selected paths, await every link
  before mounting React, and surface stylesheet load failures as render errors. Extend
  `isAllowedRequest` to allow only exact `dist/**/*.css` URLs present in either generated manifest;
  do not broaden the allowlist to package prefixes.

- [x] **Step 5: Run the targeted suite and typecheck**

  Run: `pnpm --filter @dotm4x/ui-mcp test && pnpm --filter @dotm4x/ui-mcp typecheck`
  Expected: all renderer and server tests pass and TypeScript exits successfully.

- [x] **Step 6: Run the local Browser Run smoke test**

  Start a local Wrangler worker with a temporary harness that calls `renderMockup` using the exact
  published `content.version`. Submit TSX importing `Button` and `Check` plus caller CSS. Verify HTTP 200,
  `Content-Type: image/png`, a valid PNG signature, and dimensions of 1440 × 900; visually inspect
  that both the official Button styles and caller CSS are present. Stop Wrangler and remove the
  harness. Do not deploy.

- [x] **Step 7: Commit the stylesheet resolver**

  ```bash
  git add apps/mcp/package.json apps/mcp/scripts/generate-ui-styles.mjs \
    apps/mcp/source/mockups.ts apps/mcp/source/ui-styles.generated.json \
    apps/mcp/tests/mockups.test.ts pnpm-lock.yaml
  git commit -m "fix(mcp): load imported UI component styles"
  ```
