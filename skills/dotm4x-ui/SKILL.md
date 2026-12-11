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
2. **Read what applies.** `list_guidelines`, then `get_guideline` for what the screen does. The
   rules below are a summary; the guideline decides.

   | The screen has        | Read                                                                       |
   | --------------------- | -------------------------------------------------------------------------- |
   | Fields, submission    | `patterns/forms`, `components/field`                                       |
   | Waiting, states       | `patterns/loading`, `patterns/states`                                      |
   | Popups, dialogs       | `patterns/popups`, `components/menu`, `foundations/elevation`              |
   | Choosing, on and off  | `patterns/selection`, `components/choice`, `components/toggle`             |
   | Tabs, sidebar, pages  | `components/views`, `patterns/hierarchy`, `patterns/sequential-navigation` |
   | A narrow screen       | `patterns/compact-navigation`, `foundations/layout`                        |
   | Search, tables, code  | `patterns/search`, `patterns/data-display`, `patterns/code`                |
   | Dragging, a highlight | `patterns/drag`, `patterns/highlight`, `patterns/keyboard`                 |
   | Text                  | `content/writing`, `content/voice`                                         |

3. **Choose what exists.** `search_docs`, `list_components`, and `list_blocks`. Read the component
   with `get_component` and `get_props`, and copy from `get_demo` or `get_block`.
4. **Write it**, following the rules below.
5. **Check it.** Run `check_code` on what you wrote, type-check the project, and go through
   `get_review_checklist`. Look at it in light, in dark, at a phone width, and with the keyboard.

For the setup of a project, use `get_install`. After an upgrade, use `get_changes`.

## Setup

- Import from `@dotm4x/ui`, and import `@dotm4x/ui/styles.css` once, at the entry point.
- `data-theme` and `data-mode="dark"` go on the same element, the root or a region.
- Mount one `ToastProvider` at the root. The language of the built-in words comes from
  `LocaleProvider`, not from props.

## Components

- Use a component before writing markup for the same job, and a part of it before a new wrapper.
  Never write your own version of what the library has, nor use the native element (`button`,
  `input`, `select`, `dialog`, `table`) where it has a component.
- Before you make something, search: `search_docs`, `list_components`, `list_blocks`. The block of the
  screen may already exist.
- Do not select or override a component's internal classes. Change its look with tokens.
- Icons come from `@dotm4x/ui`; `find_icon` finds them.

| To                                 | Use                                                           |
| ---------------------------------- | ------------------------------------------------------------- |
| Turn one thing on or off           | `Switch` when it applies at once, `Checkbox` in a list        |
| Pick one of a few, all visible     | `RadioGroup`, `SegmentedControl`, or `ChoiceList`             |
| Pick one of many                   | `Select`, or `Combobox` when typing narrows them              |
| Move between areas of a page       | `Tabs`                                                        |
| Move between pages                 | `Sidebar` or `Header`; `Pager` in order, `Pagination` by page |
| Run an operation or go somewhere   | `Button`, a link, or a menu; a menu never holds a value       |
| Show or hide content               | `Accordion` or `Collapsible`                                  |
| Say what stays true about content  | `Callout`; `Banner` for the whole page                        |
| Say what just happened             | `toast`                                                       |
| Say there is nothing               | `Empty`, with an `Illustration` when it helps                 |
| Show records, pairs, or one figure | `DataTable`, `DescriptionList`, `Stat`                        |
| List settings or rows that act     | `Item.Group` with `variant="boxed"`, inside `Item.Set`        |
| Say what the application is        | `AboutDialog`                                                 |
| Welcome people, once               | `WelcomeDialog`, handing over to a `Tour`                     |
| List the keyboard shortcuts        | `ShortcutsDialog`                                             |
| Jump over the navigation           | `SkipLink`, first on the page                                 |

## Layout and text

- Always arrange with the layout components. Do not write a `div` with flex, grid, or gap in a style or
  a class. When they lack something, such as a flex ratio, put that one property on the component.

  | To                                              | Use                        |
  | ----------------------------------------------- | -------------------------- |
  | Stack things down, or put them in a row         | `Stack`, `Inline`          |
  | Fit columns, or set their number                | `Grid` with `minItemWidth` |
  | Put a narrow side beside a page, stacked narrow | `Split`                    |
  | Centre in both directions                       | `Center`                   |
  | Push what follows to the end of a row           | `Spacer`                   |
  | Limit the width of a page                       | `Container`                |
  | Keep a picture or a video in proportion         | `AspectRatio`              |
  | Hold a bar while the page scrolls               | `Sticky`                   |

- The parent spaces its children with `gap`; text and components bring no outer margin. Space
  inside a group is smaller than space between groups.
- Start from the narrowest width. For cards and figures that wrap, give `Grid` a `minItemWidth`
  instead of writing media queries. Keep long text to a readable width.
- The order on screen is the order of the markup. Use logical properties (`inline-start`), never
  left and right.
- Use `Heading`, `Paragraph`, and `Text` instead of styled `h1`–`h6`, `p`, and `span`. `level` is the
  place in the outline and `size` is only the look. One level 1 per page, and no skipped levels.
- Secondary text is `tone="muted"`, not a lower opacity or a custom color.

## Look

- Colors, spacing, radius, type, and motion come from `--m4x-*` tokens, never from fixed values.
- A color means a role. The primary color marks the main action and what is active, not
  decoration. Status colors always come with words or an icon.
- Space and alignment group things before borders and boxes do. Use `Card` and its parts only when
  the content is one thing, and a shadow only for what floats.
- Nested corners are smaller than the ones around them.
- A new look is a theme: make it with `create_theme`, verify it with `check_theme`, and change
  tokens only. A theme never changes what things do.

## Forms

- Every field has a visible `label`; a placeholder is not a label. Give `label`, `description`, and
  `error` to the field and do not draw them beside it.
- Say "required" in the label or the description. Nothing adds it for you.
- Validate on blur once touched, and on submit; not while a value is first typed. A long form also
  lists its errors at the start, with a link to each field; write that summary yourself.
- A form is a `Stack`, in sections with headings when long. Group related fields with space or a
  `Fieldset`, not with cards; a section saved on its own can be a `Card`. Its actions are an `Inline` at the end; going back sits at the start
  of that row.
- While it submits, the button keeps its label, is disabled with `aria-busy`, and shows a
  `Spinner`. When it fails, what the person typed stays.

## Actions and overlays

- One primary action per view. The one beside it is `outline`, quiet or repeated ones `ghost`,
  destructive ones `danger`. Use `size="small"` in dense places.
- An icon alone has an accessible name and a `Tooltip`. A destructive action keeps visible text.
- Confirm what cannot be undone with `AlertDialog`, naming what is destroyed.
- `Dialog` is for a short task, `Sheet` for detail beside the page, `Popover` for a small choice, and
  `Tooltip` only for a hint nothing depends on.

## States and data

- Design loading, empty, error, and success along with the content.
- A `Skeleton` has the size and shape of what replaces it, so nothing jumps.
- An error says what happened and what to do, next to what failed.
- What is current, what is selected, and what has focus look different.
- Numbers that are compared align at the end. A table is for data, not layout, and scrolls sideways
  when narrow. A filtered or searched list says when nothing matches.

## Words

- Actions start with a verb and name the result: "Save changes", not "Submit" or "OK".
- Labels are short nouns. Sentence case, without all capitals or a final period.
- Speak impersonally and plainly: "The file could not be saved.", without "you", "we", jokes, or
  exclamation marks. One word for one thing, everywhere.
- Confirmations are brief: "Changes saved." An empty state says what is missing and what to do.
- Leave room for translation, and format numbers and dates for the person's locale.

## Access and motion

- Everything works with the keyboard in reading order, and nothing depends on hover or dragging.
- Focus stays visible and is never clipped. In menus, lists, trees, and navigation the moving
  highlight is the focus; do not add a ring on top of it.
- Never remove a focus ring that has nothing in its place. State is understood without color. Targets are easy to
  hit.
- Motion confirms input, explains a change, or shows progress, and exits are shorter than
  entrances. Anything you animate honors reduced motion.

## When nothing fits

Say so; do not hide it. Name the closest component and what it lacks, and recommend one of three
things: compose it from the parts that exist, add a prop to the library, or write one thing of your own
and mark it as the exception. Never copy a component into the project, and never restyle the inside
of one. When you are unsure which of two components fits, say why you picked one.

When two rules pull apart, clarity wins.
