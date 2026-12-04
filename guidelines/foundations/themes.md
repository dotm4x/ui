# Themes

A theme is a named set of values that decides how an interface looks. The guidelines decide how it works. Every interface has a theme, and [the Frontier theme](./frontier.md) is the default one. Light and dark are [modes](./colors.md#two-modes-one-meaning) of a theme, not themes of their own, so every theme defines both.

## What a theme decides

- **Color.** The color of every role, in both modes.
- **Typeface.** The families for text and for code, the sizes, the weights, and the line heights.
- **Shape.** The steps of the radius scale and the border widths.
- **Density.** The sizes of controls and the steps of spacing.
- **Depth.** The shadows and the blur behind modal content.
- **Motion.** The durations and the easing curves.
- **Focus.** The color, width, and offset of the focus indicator.

None of these is a departure from the guidelines. A theme with sharp corners, a serif typeface, or calm motion follows them as much as any other.

A theme states only what it changes, and inherits the rest from the default theme. A color role it changes is changed in both modes, because a value chosen for one rarely works in the other.

## What a theme keeps

- **Roles.** A role keeps its job. A theme does not add, remove, or reassign a role.
- **Contrast.** Text and meaningful graphics meet WCAG AA in both modes, and focus stays visible against the surfaces it appears on. See [Colors](./colors.md#contrast) and [Accessibility](./accessibility.md).
- **Structure.** The steps of a scale keep their order, so a larger step is never smaller than the one before it.
- **Behavior.** States and interaction follow the patterns and components. A theme does not change what anything does in response to a person.
- **Precedence.** Clarity comes before expression. See [Principles](../principles/README.md).

## Limits

Some choices are free only within a range, because past it the interface stops working.

- **Density.** However compact the theme, a target stays large enough to hit. See [Spacing](./spacing.md).
- **Typeface.** The smallest text stays readable, digits can be aligned, and code has a family of equal width. See [Typeface](./typeface.md).
- **Motion.** However expressive, direct feedback feels immediate, and reduced motion is honored. See [Motion](./motion.md).
- **Shape.** Nested corners stay concentric, and a corner never cuts into content. See [Shape](./shape.md).
- **Depth.** What floats stays distinguishable from what it floats over. See [Elevation](./elevation.md).

## Applying a theme

A theme applies to the root of a page or to any region inside it. A region uses its own theme, and a region without one uses the theme around it. People or the product choose a theme, and a component never chooses its own.

Changing the theme or the mode changes how things look, never what they say, where they belong, or how they respond. See [Continuity](../principles/continuity.md).

## Checking a theme

Review a theme in both modes before it is offered to anyone.

- Every pair of text and surface meets its contrast.
- Focus is visible on every surface, including the accent.
- Status colors can be told apart, and never carry meaning alone.
- The smallest text and the smallest target are still usable.
- Floating content is distinct from the page.
- The interface still explains its changes with motion reduced.

## Principle

A theme should change how an interface feels, never whether it can be understood.
