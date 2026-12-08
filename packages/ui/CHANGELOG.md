# @dotm4x/ui

## 0.1.0-alpha.2

### Minor Changes

- 08ccfc7: `Command` has a new look: the search and a footer on the frame, and the list on a panel set into it.
  `Command.Footer` is new, and the dialog shows it by default. The first command is highlighted, so
  Enter runs it, and what is named after the query comes before what only mentions it.

### Patch Changes

- 4b27d0a: `Sidebar` opens and closes smoothly: it eases in and out, its icons stay where they are while only
  the width moves, and the labels return once there is room for them. The
  collapsed rail is 3.5rem wide, so each icon sits in its middle.

## 0.1.0-alpha.1

### Minor Changes

- The first release of dotm4x/ui, a design system you can make your own.
- **Components:** actions, selection, fields, navigation, overlays, feedback, and content, accessible
  from the start and built on one way of composing them.
- **Themes:** a theme is a stylesheet that changes tokens, in light and dark, without changing how
  anything behaves.
- **Icons:** one set on one grid, each with its own animation, that can turn into one another.
- **Motion:** backgrounds, text effects, and effects for your own content, still for people who ask
  for less motion.
- **Illustrations:** animated drawings for what is empty, broken, offline, or not built yet, and the
  `Blueprint` primitive to draw your own.
