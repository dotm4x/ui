# Contributing to site

`@dotm4x/ui-site` is the documentation and marketing site of dotm4x/ui. It is an Astro site
that builds plain static files, and it uses the components, icons, and styles of
[`@dotm4x/ui`](../../packages/ui/README.md).

Follow the workspace [CONTRIBUTING.md](../../CONTRIBUTING.md) and [AGENTS.md](../../AGENTS.md)
first. This file adds the rules that are specific to the site.

## Structure

```text
apps/site/
├── documentation/
│   └── content/             # the pages: one folder per page
├── source/
│   ├── components/          # site UI: documentation shell, theme, header, footer, logo
│   ├── documentation/       # the documentation engine: navigation, headings, demos, page registry
│   ├── layout/              # layouts shared by routes
│   └── pages/               # one folder per screen: home, covers, not found
├── app/
│   ├── pages/               # the routes: one `.astro` file or endpoint each
│   ├── layouts/             # the document: head, metadata, mode script
│   └── islands/             # the React tree that each kind of page hydrates
├── public/                  # files served as they are
└── astro.config.mjs         # static build
```

Import across the source with the `#/` alias, for example `#/documentation/navigation.js`.

## The documentation engine

The engine in `source/documentation/` has no React in it where it can avoid it, so it stays easy to test.

- `build/manifest.ts` scans `documentation/content/` and lists the pages. `pages.ts` runs it once on the server and
  derives the tree and the reading order; `compile.ts` turns the MDX of a page into a component.
  Editing a page shows up on the next request of the dev server.
- `navigation.ts` builds the sidebar tree, the reading order, and the breadcrumbs from the pages.
- `headings.ts` collects the headings that the table of contents links to.
- `demos.ts` locates the examples in a page's `demos` folder.

Keep decisions in these pure modules and test them. Components only render what they return.

## Server and client code

Astro renders every page to HTML while the site is built. A route in `app/pages/` reads the files
and hands the result, as serializable props, to one React island that renders the whole page and
hydrates in the browser.

- Only `.astro` files, endpoints, and the modules they call may use Node. A component reads what the
  server worked out from `usePageData()`; add it in `source/documentation/build/page-data.ts`.
- `compile.ts` compiles the MDX of a page to code on the server, and the island runs it.
- Load examples through `documentation/demo-modules.ts`, so Vite compiles only the one asked for.
- Read the address with `usePathname` and move with `navigate` from `source/router.tsx`. Links are
  plain anchors with `sitePath`; Astro's client router takes them. Add `data-astro-reload` to one
  that must load a new document.
- Set the title and description of a page in its route, through the `Base` layout.

## Writing documentation

- A folder is a URL. Each page is `<folder>/index.mdx`, and `documentation/content/index.mdx` is `/documentation`.
  `demos` and `assets` folders are not pages.
- Frontmatter drives the sidebar and the page header:

  | Field         | Purpose                                                                    |
  | ------------- | -------------------------------------------------------------------------- |
  | `title`       | Page title and sidebar label. Required.                                    |
  | `description` | Summary shown under the title.                                             |
  | `order`       | Position among siblings. Without it, pages sort by title.                  |
  | `icon`        | Name of an icon shown in the sidebar. Add it to `documentation/icons.tsx`. |
  | `status`      | `draft`, `beta`, or `stable`.                                              |
  | `sidebar`     | Set to `false` to keep the page out of the sidebar.                        |

- Do not add an H1. The page header renders the title.
- MDX files contain no imports. They can use `<Demo name="..." />`, `<PageList />`,
  `<Callout title="..." tone="...">`, `<PackageManagerTabs />`, and `<IconGallery />`.
- A section that has pages of its own gets an `Overview` row in the sidebar automatically, so a
  row never toggles and navigates at once.
- Write the text of a callout directly inside it. Do not nest block elements in it.
- Fenced code blocks render through the `CodeBlock` with client-side highlighting.

### Demos

- Put one demo per file in `<page>/demos/`, named in kebab-case, such as `with-icon.tsx`, with
  a default export.
- Reference it by its camelCase name: `<Demo name="withIcon" />`.
- Every component page has a `default` demo, and says what each demo shows in a sentence before it.
  A test checks both.
- Its card in the gallery is a sketch, in `source/components/component-sketches/`: a skeleton made
  of the shared pieces, which moves while the card is pointed at. Every loop starts and ends at the
  pose at rest, and on leaving the card it plays back to it. A component that only shows something is listed in `still` and does not move. A test
  fails when a component has no sketch. The illustrations show their own drawing instead.
- Demos use the real components. They are checked like any other source.
- A demo runs in the browser, so it may use hooks. The file is shown as written in the Code
  tab.

### Component pages

Every component page follows the same order: `## Usage`, `## Examples`, `## Parts`, `## Types`
when its props name any, and `## Accessibility`.

The site adds `## Installation` above the page and `## More like this` below it, so a page writes
neither, and no list of related pages. A component kept out of the package entry is named, with the
packages it needs, in `source/documentation/component-pages.ts`.

- Give `## Parts` one `###` subsection per exported part, written as a dotted path: `### Button`,
  `### Table.Row`. Say what it renders and which native attributes it takes.
- Do not write the props by hand: `<ApiProps of="Table.Row" />` reads them from the library, and
  `<ApiTypes />` under `## Types` shows the types they name.
- Show the fields of a data type where the page talks about it with `<ApiType name="TourStep" />`.
- A prop is documented where it is declared, with a JSDoc comment and, when it has one, `@default`.

## Styles

Use the design tokens. Do not hardcode colors, spacing, typography, or radii. Keep site styles
in a stylesheet next to the component they style, scoped to site classes.

## Verification

From the repository root:

```sh
pnpm --filter @dotm4x/ui-site typecheck
pnpm --filter @dotm4x/ui-site test
pnpm --filter @dotm4x/ui-site build
pnpm lint
pnpm format:check
```

The site imports the built package, so run `pnpm build` once before the first test or dev run.
Open new pages in the browser and check that they appear in the sidebar in the intended order.

## Guideline examples

A guideline shows what to do and what to avoid in a table headed "Do" and "Don't". The page shows
each row as a pair of live examples drawn with the real components, and the words of the row are
their captions. The guideline does not name its examples, so it stays independent of the site.

- `source/documentation/guideline-examples.ts` lists the examples of each table, by guideline, in
  the order of the tables and of their rows.
- `source/components/guideline-examples/examples/<name>.tsx` draws one pair. It takes the side to
  draw, `do` or `dont`, and `registry.ts` lists it.
- The examples are illustrations: they are hidden from assistive technology and cannot take the
  focus. An example that shows a movement is listed as interactive, so people can play it.
- A test fails when a table has no example for a row, or an example has no row.
