# dotm4x/ui

![dotm4x/ui: A design system you can make your own.](assets/brand/social/readme-banner.png)

**A design system you can make your own.**

[![npm](https://img.shields.io/npm/v/@dotm4x/ui?style=flat-square)](https://www.npmjs.com/package/@dotm4x/ui)
[![npm downloads](https://img.shields.io/npm/dm/@dotm4x/ui?style=flat-square)](https://www.npmjs.com/package/@dotm4x/ui)
[![MIT license](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](./LICENSE)

[Documentation](https://ui.dotm4x.com) · [Components](https://ui.dotm4x.com/documentation/components) · [Icons](https://ui.dotm4x.com/documentation/icons) · [Themes](https://ui.dotm4x.com/themes) · [Agents](https://ui.dotm4x.com/documentation/agents)

Components, motion, themes, and illustrations for every state.

> [!WARNING]
> dotm4x/ui is in alpha. Components, tokens, and APIs are still changing, and the package is not on npm yet.

## Why dotm4x/ui

- **Themes, not forks.** Pick one from the [catalogue](https://ui.dotm4x.com/themes) or make your own in the editor. Each has a light and a dark mode.
- **Behavior that holds.** Keyboard, focus, motion, and accessibility follow the same [guidelines](./guidelines/README.md) in every theme.
- **From buttons to editors.** Everyday controls, and also the hard ones: rich text, video, signatures, 3D models.
- **Icons that move.** Every icon has its own animation, and can turn into another.
- **Every state is drawn.** [Illustrations](https://ui.dotm4x.com/documentation/components/illustrations) for what is empty, broken, offline, or not built yet.
- **Ready for your assistant.** An [MCP server](https://ui.dotm4x.com/documentation/agents) lets it read the documentation, build themes, and review what it wrote.

<p align="center">
  <img src=".github/demo.gif" width="100%" alt="A wall of cards built with dotm4x/ui used with a pointer: forms, a menu, charts, a payout slider, notifications, and a switch to light mode" />
</p>

## Requirements

- React and React DOM 19.
- A bundler that handles CSS imports, such as the one in Vite or Next.js. The package ships ES modules.

## Installation

```sh
npm install @dotm4x/ui
```

Then import the styles once and use any component.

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

## Themes

A theme is a stylesheet in your project that sets only the tokens it changes. A color it changes is set for light and dark.

```css
/* acme-theme.css */
[data-theme='acme'] {
  --m4x-radius-md: 0.25rem;
  --m4x-color-primary: #6d28d9;
  --m4x-color-primary-hover: color-mix(in srgb, #6d28d9, black 12%);
  --m4x-color-primary-active: color-mix(in srgb, #6d28d9, black 24%);
  --m4x-color-on-primary: #ffffff;
  --m4x-color-focus: #6d28d9;
}

[data-theme='acme'][data-mode='dark'] {
  --m4x-color-primary: #b794ff;
  --m4x-color-primary-hover: color-mix(in srgb, #b794ff, white 12%);
  --m4x-color-primary-active: color-mix(in srgb, #b794ff, white 24%);
  --m4x-color-on-primary: #170b2e;
  --m4x-color-focus: #b794ff;
}
```

Import it after the styles of the package:

```tsx
import '@dotm4x/ui/styles.css'
import './acme-theme.css'
```

Then name it on the root element, or on any region:

```html
<html data-theme="acme" data-mode="light"></html>
```

The [editor](https://ui.dotm4x.com/themes/editor) writes this file for you, and the [catalogue](https://ui.dotm4x.com/themes) has themes ready to copy.

## Components

| Category                                                                      | Some of what is in it                                            |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [Actions](https://ui.dotm4x.com/documentation/components/actions)             | Button, copy button, toolbar                                     |
| [Fields](https://ui.dotm4x.com/documentation/components/fields)               | Input, date picker, file upload, rich text editor, signature pad |
| [Selection](https://ui.dotm4x.com/documentation/components/selection)         | Select, checkbox, switch, slider, calendar                       |
| [Navigation](https://ui.dotm4x.com/documentation/components/navigation)       | Tabs, sidebar, breadcrumb, pagination, tree                      |
| [Overlays](https://ui.dotm4x.com/documentation/components/overlays)           | Dialog, popover, dropdown menu, tooltip, command                 |
| [Feedback](https://ui.dotm4x.com/documentation/components/feedback)           | Toast, banner, progress, spinner, empty                          |
| [Content](https://ui.dotm4x.com/documentation/components/content)             | Card, data table, chart, carousel, video player                  |
| [Backgrounds](https://ui.dotm4x.com/documentation/components/backgrounds)     | Aurora, mesh, dots, constellations                               |
| [Text](https://ui.dotm4x.com/documentation/components/text)                   | Reveals, counters, and other ways for words to arrive            |
| [Effects](https://ui.dotm4x.com/documentation/components/effects)             | Tilt, spotlight, shine, magnetic                                 |
| [Illustrations](https://ui.dotm4x.com/documentation/components/illustrations) | Not found, no data, offline, under construction                  |

## Use it with your assistant

```sh
claude mcp add --transport http dotm4x-ui https://ui.dotm4x.com/mcp
```

[Other assistants](https://ui.dotm4x.com/documentation/agents) take the same address.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) to set up the project and send changes.

## License

[MIT](./LICENSE)
