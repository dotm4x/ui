# @dotm4x/ui

## 0.1.0-alpha.3

### Minor Changes

- 873d755: `CodeBlock` takes tabs: `CodeBlock.Tabs`, `CodeBlock.TabList`, `CodeBlock.Tab`, and `CodeBlock.Panel` show several codes in one block, with the tabs in its header, and only the panel moves when one is chosen.
- b4db747: `@dotm4x/ui/icons` is new: the icon components alone, to look them up by name without bringing the
  rest of the library. Importing icons from `@dotm4x/ui` works as before.
- 21db3ec: `LensEffect` is gone: it did what `Magnifier` does. To magnify a picture, use `Magnifier`.

### Patch Changes

- 83ffbb4: Two new icons: `Mcp`, a plug on its way into a socket, and `Skill`, an open book with a spark.
- c373db5: The check of a chosen `ChoiceGrid` or `ChoiceList` item grows into place instead of appearing at once.
- c373db5: `SegmentedControl` draws its rail with the field background, like the other controls, and its selected item stands out from it in both modes.
- fbbf006: `TiltEffect` feels three dimensional: it tips up to the whole of `max`, now 18 degrees by default, lifts,
  floats what is inside over its surface, and casts a shadow.
- 26e06ce: `Avatar.Image` shows its picture when it finished loading before the page came alive, instead of keeping the fallback.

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
