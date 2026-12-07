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

## Installation

```sh
npm install @rayscale/frontier
```

Then import the styles once and use any component. It works with React 19.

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

## Use it with your assistant

```sh
claude mcp add --transport http frontier https://rayscale.online/frontier/mcp
```

[Other assistants](https://rayscale.online/frontier/documentation/agents) take the same address.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) to set up the project and send changes.

## License

[MIT](./LICENSE)
