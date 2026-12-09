---
name: dotm4x-ui
description: Build, change, or review interfaces made with dotm4x/ui (@dotm4x/ui), following its design guidelines. Use it for screens, forms, dashboards, navigation, empty states, and themes in a project that has @dotm4x/ui, or when asked to use dotm4x/ui.
---

# dotm4x/ui

A good dotm4x/ui interface is made of its components, says plainly what it does, and works with a
keyboard, in light and dark, with or without motion.

## Where the truth is

Do not write components, props, or values from memory: the library is in alpha and changes. Ask the
MCP server, at `https://ui.dotm4x.com/mcp`. If it is not connected, say so and offer to add it:

```bash
claude mcp add --transport http dotm4x-ui https://ui.dotm4x.com/mcp
```

Without it, read the pages listed in `https://ui.dotm4x.com/llms.txt`.

## How to work

1. **Understand the screen.** Name the one thing the person comes to do. What serves it goes first;
   the rest is quieter or elsewhere.
2. **Read what applies.** `list_guidelines`, then `get_guideline` for the patterns involved, such as
   `patterns/forms`, `patterns/loading`, or `patterns/states`.
3. **Choose what exists.** `search_docs`, `list_components`, and `list_blocks`. Read the component
   with `get_component` and `get_props`, and copy from `get_demo` or `get_block`.
4. **Write it**, following the rules below.
5. **Check it.** Run `check_code` on what you wrote, type-check the project, and go through
   `get_review_checklist`. Look at it in light, in dark, and at a phone width.

For the setup of a project, use `get_install`. After an upgrade, use `get_changes`.

## Rules

**Components**

- Use a component before writing markup for the same job, and a part of it before a new wrapper.
- Import from `@dotm4x/ui`, and import `@dotm4x/ui/styles.css` once, at the entry point.
- Do not select or override a component's internal classes. Change its look with tokens.
- Icons come from `@dotm4x/ui`; `find_icon` finds them. An icon alone needs a label that names the
  action.

**Look**

- Colors, spacing, radius, type, and motion come from `--m4x-*` tokens, never from fixed values.
- One primary action per view. The others are secondary or quiet.
- Space and alignment group things before borders and boxes do.
- A new look is a theme: make it with `create_theme`, verify it with `check_theme`, and change
  tokens only. A theme never changes what things do.

**States**

- Design loading, empty, error, and success along with the content.
- An error says what happened and what to do, next to what failed. A failed submission keeps what
  the person typed.
- What is not built yet, or not there, gets an `Illustration` with words, not a blank space.

**Words**

- Actions start with a verb and name the result: "Save changes", not "Submit".
- Labels are short nouns. Sentence case, without all capitals.

**Access**

- Everything works with the keyboard, focus stays visible, and nothing depends on hover.
- State is understood without color.
- Motion confirms input, explains a change, or shows progress. It honors reduced motion.

When two rules pull apart, clarity wins.
