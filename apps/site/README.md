# dotm4x/ui Site

**The home of the dotm4x/ui documentation.**

The site for the dotm4x/ui design language. It is a Next.js app that exports plain static files, and it uses the styles and components of [`@dotm4x/ui`](../../packages/ui/README.md).

## Contents

- [What is in the site](#what-is-in-the-site)
- [Development](#development)
- [Structure](#structure)
- [Deployment](#deployment)
- [Development status](#development-status)

## What is in the site

- **Landing** — A home page that introduces the system, with the header and footer.
- **Documentation** — A navigation tree, breadcrumbs, a table of contents, and page navigation around every page.
- **Component pages** — Live examples with their source, the API of each part, and accessibility notes. Every component has one.
- **Icons** — A searchable catalog of every icon with its usage.
- **Themes** — A catalogue, a page for each theme, and an editor to make your own.
- **Agents** — How to connect an assistant to the MCP server, and the `llms.txt` index.
- **Mode** — Light, dark, or the system setting, remembered between visits.

## Development

The site is a workspace project. Run these from the repository root.

| Command                                   | Description                            |
| ----------------------------------------- | -------------------------------------- |
| `pnpm site`                               | Starts the development server.         |
| `pnpm --filter @dotm4x/ui-site build`     | Builds the site into `apps/site/out/`. |
| `pnpm --filter @dotm4x/ui-site test`      | Runs the tests.                        |
| `pnpm --filter @dotm4x/ui-site typecheck` | Type-checks the site.                  |

The site imports `@dotm4x/ui`, which is served from the built package. Run `pnpm build` once so that `packages/ui/dist` exists before starting the development server.

Documentation lives in `documentation/content/`. See [CONTRIBUTING.md](./CONTRIBUTING.md) for how to write a page, a demo, or an API reference.

## Structure

```text
apps/site/
├── documentation/
│   └── content/        # the pages: one folder per page
├── source/
│   ├── components/     # documentation shell, theme, header, footer
│   ├── documentation/  # the documentation engine
│   ├── layout/         # shared layouts
│   └── pages/          # the screens: home, covers, not found
├── app/                # the routes: layouts and pages
└── next.config.ts
```

## Deployment

The `dotm4x-ui` Worker serves the site at `ui.dotm4x.com`. It is connected to this
repository with Workers Builds, so a push to `main` builds and deploys it, with no token kept in
GitHub.

| Setting        | Value                                                                         |
| -------------- | ----------------------------------------------------------------------------- |
| Branch         | `main`, with builds for other branches off                                    |
| Root directory | `/apps/site`                                                                  |
| Build command  | `pnpm --filter "@dotm4x/ui-site^..." build && pnpm run build:worker`          |
| Deploy command | `npx wrangler deploy --env production`                                        |
| Watch paths    | `apps/site/*`, `packages/*`, `.changeset/*`, `package.json`, `pnpm-lock.yaml` |
| Variables      | `NODE_VERSION=22`, `PNPM_VERSION=12.18.0`                                     |

## Development status

> [!WARNING]
> The site is under active development. It documents the components and the icons.
>
> More information will be added as the site progresses.
