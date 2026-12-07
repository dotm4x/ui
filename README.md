# Frontier

![Frontier: change the look, keep the behavior](apps/site/app/opengraph-image.png)

**Change the look. Keep the behavior.**

[![npm](https://img.shields.io/npm/v/@rayscale/frontier?style=flat-square)](https://www.npmjs.com/package/@rayscale/frontier)
[![npm downloads](https://img.shields.io/npm/dm/@rayscale/frontier?style=flat-square)](https://www.npmjs.com/package/@rayscale/frontier)
[![MIT license](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](./LICENSE)

[Documentation](https://rayscale.online/frontier) · [Components](https://rayscale.online/frontier/documentation/components) · [Icons](https://rayscale.online/frontier/documentation/icons) · [Themes](https://rayscale.online/frontier/themes) · [Agents](https://rayscale.online/frontier/documentation/agents)

Accessible components and icons with considered defaults. Start with a design that works, and make it your own.

> [!WARNING]
> Frontier is in alpha. Components, tokens, and APIs are still changing.

## Why Frontier

- **Themes, not forks.** Pick one from the [catalogue](https://rayscale.online/frontier/themes) or make your own in the editor. Each has a light and a dark mode.
- **Behavior that holds.** Keyboard, focus, motion, and accessibility follow the same [guidelines](./guidelines/README.md) in every theme.
- **From buttons to editors.** Everyday controls, and also the hard ones: rich text, video, signatures, 3D models.
- **Icons that move.** Every icon has its own animation, and can turn into another.
- **Ready for your assistant.** An [MCP server](https://rayscale.online/frontier/documentation/agents) lets it read the documentation, build themes, and review what it wrote.

<p align="center">
  <img src=".github/demo.gif" width="100%" alt="Cards built with Frontier used with a pointer while the theme changes: a chart, switches, a calendar, sliders, a sign-in form, plans and sharing" />
</p>

## Requirements

- React and React DOM 19.
- A bundler that handles CSS imports, such as the one in Vite or Next.js. The package ships ES modules.

## Installation

```sh
npm install @rayscale/frontier
```

Then import the styles once and use any component.

```tsx
import { Button, Check } from '@rayscale/frontier'
import '@rayscale/frontier/styles.css'

export function Example() {
  return (
    <Button>
      <Check /> Save
    </Button>
  )
}
```

## Themes

A theme is a stylesheet in your project that sets only the tokens it changes. A color it changes is set for light and dark.

```css
/* acme-theme.css */
[data-theme='acme'] {
  --frontier-radius-md: 0.25rem;
  --frontier-color-primary: #6d28d9;
  --frontier-color-primary-hover: color-mix(in srgb, #6d28d9, black 12%);
  --frontier-color-primary-active: color-mix(in srgb, #6d28d9, black 24%);
  --frontier-color-on-primary: #ffffff;
  --frontier-color-focus: #6d28d9;
}

[data-theme='acme'][data-mode='dark'] {
  --frontier-color-primary: #b794ff;
  --frontier-color-primary-hover: color-mix(in srgb, #b794ff, white 12%);
  --frontier-color-primary-active: color-mix(in srgb, #b794ff, white 24%);
  --frontier-color-on-primary: #170b2e;
  --frontier-color-focus: #b794ff;
}
```

Import it after the styles of the package:

```tsx
import '@rayscale/frontier/styles.css'
import './acme-theme.css'
```

Then name it on the root element, or on any region:

```html
<html data-theme="acme" data-mode="light"></html>
```

The [editor](https://rayscale.online/frontier/themes/editor) writes this file for you, and the [catalogue](https://rayscale.online/frontier/themes) has themes ready to copy.

## Components

| Category                                                                           | Some of what is in it                                            |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [Actions](https://rayscale.online/frontier/documentation/components/actions)       | Button, copy button, toolbar                                     |
| [Fields](https://rayscale.online/frontier/documentation/components/fields)         | Input, date picker, file upload, rich text editor, signature pad |
| [Selection](https://rayscale.online/frontier/documentation/components/selection)   | Select, checkbox, switch, slider, calendar                       |
| [Navigation](https://rayscale.online/frontier/documentation/components/navigation) | Tabs, sidebar, breadcrumb, pagination, tree                      |
| [Overlays](https://rayscale.online/frontier/documentation/components/overlays)     | Dialog, popover, dropdown menu, tooltip, command                 |
| [Feedback](https://rayscale.online/frontier/documentation/components/feedback)     | Toast, banner, progress, spinner, empty                          |
| [Content](https://rayscale.online/frontier/documentation/components/content)       | Card, data table, chart, carousel, video player                  |

## Use it with your assistant

```sh
claude mcp add --transport http frontier https://rayscale.online/frontier/mcp
```

[Other assistants](https://rayscale.online/frontier/documentation/agents) take the same address.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) to set up the project and send changes.

## License

[MIT](./LICENSE)
