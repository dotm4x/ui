# @dotm4x/ui

**A design system you can make your own.**

The React implementation of the dotm4x/ui design language: components, icons, illustrations, and design tokens, built to work together.

The [design guidelines](../../guidelines/README.md) state intent and behavior. This package implements them and does not extend them.

## Usage

Import the stylesheet once, then use the components and icons.

```tsx
import { Button, Check } from '@dotm4x/ui'
import '@dotm4x/ui/styles.css'

export function Example() {
  return (
    <Button>
      <Check /> Save
    </Button>
  )
}
```

React and React DOM 19 are required as peer dependencies.

The default mode is light. Set `data-mode="dark"` on the root element to switch every color role to its dark value.

## Cascade layer

The component styles, and the base rules of `styles.css`, sit in the `m4x` [cascade layer](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer). Styles of yours that are in no layer win over them, whatever their specificity. That includes a CSS reset, so put a reset in a layer that comes before `m4x`.

Layers rank in the order a page first names them, so name yours before any of dotm4x/ui's styles load. With Tailwind CSS 4, start your global stylesheet with this line, and import that stylesheet first. Utilities then win over dotm4x/ui, and dotm4x/ui wins over the Tailwind reset.

```css
@layer theme, base, m4x, components, utilities;
@import 'tailwindcss';
```

The tokens are not in a layer.

## Themes

dotm4x/ui is theme first: components say how things behave, and a theme how they look. The default theme is dotm4x/ui. A theme is a stylesheet in your own project that sets the tokens of the system. Import it after the main stylesheet, and set `data-theme` and `data-mode` on the element where it applies, which can be the root element or any region.

```tsx
import '@dotm4x/ui/styles.css'
import './acme-theme.css'
```

```html
<html data-theme="acme" data-mode="dark"></html>
```

Set both attributes on the same element, so a region does not depend on the mode around it. `data-theme="default"` restores the default theme inside a region.

A theme sets only what it changes and inherits the rest from the default one. A color role it changes is set in both modes, under `[data-theme='<name>']` and `[data-theme='<name>'][data-mode='dark']`. Check a stylesheet against the guidelines with:

```sh
pnpm --filter @dotm4x/ui-themes check:themes path/to/acme-theme.css
```

The theme is named after its file. The command reports the roles that are missing and every contrast requirement that is not met. See [Themes](../../guidelines/foundations/themes.md).

## What's included

- **Components** — React components built on native HTML semantics, with composable parts for compound components, available from the package entry.
- **Icons** — A set of icons that follow one grid and one stroke, available from the package entry.
- **Illustrations** — Animated drawings for the states of an interface, and the `Blueprint` primitive they are made with.
- **Styles** — Design tokens and component styles through `@dotm4x/ui/styles.css`.
- **Typeface** — For the default theme, Geist, with Geist Mono for code, loaded by the stylesheet through `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`. The system font is the fallback.

## Testing with Vitest

The components import their own stylesheets. When Vitest loads the package with Node, as it does in the `node` environment, the test fails with `Unknown file extension ".css"`. Have Vite process the package instead:

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    server: { deps: { inline: ['@dotm4x/ui'] } },
  },
})
```

## Exports

| Path                       | Contents                                                |
| -------------------------- | ------------------------------------------------------- |
| `@dotm4x/ui`               | Components, icons, and their types.                     |
| `@dotm4x/ui/styles.css`    | Design tokens, the font face, and component styles.     |
| `@dotm4x/ui/icons`         | The icon components alone, to look them up by name.     |
| `@dotm4x/ui/icon-metadata` | Descriptive data of every icon, without the components. |

## Development

> [!WARNING]
> `@dotm4x/ui` is in alpha: components, tokens, and APIs can change between versions.

Run the scripts from the repository root, as described in the [workspace README](../../README.md). The package conventions are in [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

dotm4x/ui is licensed under the [MIT License](../../LICENSE).

The brand icons use the shapes of [Simple Icons](https://simpleicons.org) (CC0) and, for
`Antigravity` and `Codex`, of [LobeHub Icons](https://github.com/lobehub/lobe-icons) (MIT,
Copyright LobeHub). Each logo is a trademark of its owner.

The characters of `Avatar` adapt the silhouettes, eye placement, and expressions of
[blobatar](https://github.com/Alain00/blobatar) (MIT, Copyright Alain).
