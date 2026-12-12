# @dotm4x/ui

## 0.1.0-alpha.10

### Minor Changes

- 852cd13: `AutoSize` is now a component of the effects: it animates the height, the width, or both of a box to follow its content, and the other components use it too.

  **Breaking:** `AutoHeight` is gone. Use `AutoSize`, which follows the height by default and has no wrapper element around it.

## 0.1.0-alpha.9

### Minor Changes

- 20b3ff5: Five more layout components: `Center`, `Spacer` (takes the room that is left in a row), `Split` (a narrow side beside a wide page, stacked when narrow), `AspectRatio`, and `Sticky`.

  **Breaking:** the `Split` icon is now `SplitIcon`, so the name belongs to the new component.

- 568abcb: `ShortcutsDialog` shows the keyboard shortcuts of an application, in groups and with a search by name or keys.
- aa84685: `WelcomeDialog` welcomes people to an application in a few steps: it opens once, remembers it, and can hand over to a `Tour`.

### Patch Changes

- 30ddab3: The body of `Sheet` and the playlist of `AudioPlayer` scroll in a `ScrollArea`, with blurred edges and a scrollbar of the theme. The blur reads `--m4x-blur-subtle`, reaches less far by default, and leaves what has the focus sharp.
- 568abcb: With `edgeEffect="blur"`, `ScrollArea` blurs content made of groups row by row, instead of a whole group at once.

## 0.1.0-alpha.8

### Minor Changes

- 3a589d9: `AboutDialog` is the About window of an application: name, version, links, credits, license, and troubleshooting information, each row shown when it has its data.
- 7025d82: `Dialog` takes `Dialog.Pages`, `Dialog.Page`, and `Dialog.PageTrigger`: pages that slide over each other inside the dialog, with a back button, as in a settings or About window.
- 7025d82: `Item` builds settings lists: `Item.Group` takes `variant="boxed"`, `title`, and `description`; `Item` takes `pressable`, so pressing the row presses its control; and `Item.Value` and `Item.Indicator` end a row with a value or an icon.
- e9204d8: `SkipLink` is a link shown only while focused, to jump over the navigation to the content.

### Patch Changes

- 3a589d9: The moving highlight sits exactly on rows inside a bordered box and copies each of their four corners, and the rows of boxed lists answer to the arrow keys, Home, and End.
- 3460f88: In groups with a moving highlight, such as sidebars, trees, calendars, and navigation menus, the highlight alone shows keyboard focus, without a ring on top of it. `TableOfContents` highlights the focused link too.
- d2120a7: Options with a `description` in `Select` and `Combobox` no longer overlap in a long list, and have more room above, below, and between their two lines.
- 7025d82: The list of a `Select` is never narrower than its options need under a small trigger, and `Select` and `Combobox` lists no longer grow from nothing when they open after being kept closed.
- 3a589d9: The hover highlight of `Table` rows, and of the rows of a boxed `Item.Group`, travels from one row to the next. `Item.Set` holds several boxed groups and moves one highlight over all of them.

## 0.1.0-alpha.7

### Minor Changes

- 22aaf51: The options of `Select` and `Combobox` take a `description`, shown under their label.
- 06c2508: `SearchField` is a search input with a search icon, a clear button that Escape also triggers, a spinner while results load, and a key hint shown while it is empty. `Enter` calls `onSubmit`. The theme catalog, the playground, and the icon gallery use it.
- 6e2655d: `Select` takes `Select.Media`, an icon or a picture at the start of an option, and `Select.Search`, a search field at the top of the list that filters the options. `Select.Item` takes a `label` for the text the search matches.
- b0a3ae4: `Sheet.Content` takes `floating`, which lifts the sheet off its edge as a card, with a border, a shadow, and rounded corners. Its `surface`, `blur`, `elevation`, and `radius` take the header's values.
- 4bdab35: New typography components, `Heading`, `Text`, and `Paragraph`, and layout components, `Stack`, `Inline`, `Grid`, and `Container`.

  **Breaking:** the letters-that-grow-bolder effect `TextWeight` is now `TextWeightHover`, and the `Heading` icon is now `HeadingIcon`, so the names belong to the new components.

  New tokens: `--m4x-container-*` for the widths of `Container`, and `--m4x-font-size-display`, `--m4x-line-height-display`, and `--m4x-letter-spacing-display`. Wrappers inside components that only arranged their children no longer carry a class of their own.

### Patch Changes

- 22aaf51: The search field of `Command.Dialog` takes the focus as the palette opens, so `Enter` works at once.
- 22aaf51: The lists of `Select` and `Combobox` open at their full height, and then follow the height of the results with an animation as the query changes.
- fc2d503: The augmented reality button of `ModelViewer` reads "View in AR" instead of "View in your space".

## 0.1.0-alpha.6

### Minor Changes

- aa44383: **Breaking:** the default theme is `data-theme="default"`, not `data-theme="m4x"`. Set that attribute to bring it back inside a region. Its catalog entry is `default` too.

## 0.1.0-alpha.5

### Minor Changes

- 1fe7866: `Header` has a `floating` mode: a centered pill that stays at the top, with its menu panel growing out of its bottom edge. Its appearance is set by four props: `surface` (`solid`, `glass`, or `transparent`), `blur`, `elevation`, and `radius`. `useHeaderScroll` exposes the scroll state of a `dynamic` header to custom markup.
- 523f749: **Breaking:** the language of a component now comes only from `LocaleProvider`. The `labels` prop is
  gone from `AudioPlayer`, `VideoPlayer`, `ModelViewer`, `InlineEdit`, `PhoneInput`, `RichTextEditor`,
  `SignaturePad`, `VoiceRecorder`, `Tour`, `EmojiGrid`, and `EmojiPicker`, and so are their `*Labels`
  types. `EmojiGrid`, `EmojiPicker`, and `PhoneInput` no longer take `locale`.

  Wrap them in `<LocaleProvider locale="es">` instead.

- 6a4ecd3: `RadioGroup.Item` takes `children`, a group of options shown under it while it is chosen. It opens and closes with the same animation as a tree group, and its choices are kept while it is closed, but are disabled, so they do not reach the form. The Home and End keys stay within each group.

### Patch Changes

- c2345ce: `Collapsible` and `Accordion` open their content out of a blur with a fading bottom edge, over the enter duration, and close it faster. Under reduced motion the height changes at once and only the fade plays. Tree and sidebar groups keep their own staggered animation.
- 40418db: `EmojiGrid` shows its skin tones as a `ChoiceList`. `ChoiceList.Item` takes an `indicator`, which replaces the check of the chosen row, or hides it with `null`. A category heading of `EmojiGrid` no longer lets the row above show over it.
- 2b45beb: `RichTextEditor` no longer fails to hydrate on a server-rendered page: its placeholder is drawn after the page is alive.

## 0.1.0-alpha.4

### Minor Changes

- bb7af2d: Adds the `--m4x-color-on-danger` token for the text of a danger button, so a theme can change it. Its value is unchanged: white in both modes.
- bb7af2d: Adds loop duration tokens for decorative animations: `--m4x-duration-loop-quick` (1s), `--m4x-duration-loop-steady` (2.5s), `--m4x-duration-loop-slow` (5s), and `--m4x-duration-loop-ambient` (7s). The shine, shimmer, guide frame beam, cursor blink, and characters background use them, and the theme editor's motion presets set them.
- 06a71e5: Select, Combobox, Field, Command, and Toolbar type their props from the HTML element they render and their own props, not from Base UI. Breaking: `Field.Label` no longer takes `nativeLabel`; passing `render` makes it a non-native label by itself.
- ec5b8d9: Breaking: `asChild` is replaced by `render` on `Button`, `ChoiceGrid.Item`, and `ChoiceList.Item`. Pass the element to render, such as `<Button render={<a href="/docs" />}>Docs</Button>`; the component's children become its content.
- 78e4a5b: `Sidebar` takes `overlay`, which floats the expanded sidebar over the page instead of pushing it aside. The page keeps room for the collapsed rail, so opening and closing never moves the content.
- 93de38d: Badge, Pagination, CodeBlock, and Item accept `size="large"`, so every component with sizes offers `small`, `medium`, and `large`.

### Patch Changes

- 06a71e5: `Command`'s `onItemSelect` receives the chosen item, as its type said it should not. Existing handlers keep working.
- bb7af2d: Transitions and one-shot animations of the guide frame, click, particles, shine, text highlight, and sidebar use the motion tokens instead of fixed durations and curves. The sidebar collapse is now 360ms instead of 400ms, and the effects that used a fixed curve now use the emphasized curve.
- 78e4a5b: In a collapsed `Sidebar`, rows with a badge keep the width of the icon, so their hover highlight no longer runs past the rail. The sidebar's tooltips share one `TooltipGroup`, so moving between icons switches the tooltip without a delay.
- 78e4a5b: The submenu of `Sidebar` no longer remounts when the sidebar opens or closes, so its chevron fades in beside the label instead of appearing over the folder icon for a frame.
- bb7af2d: The blinking cursor of `TextTyping` stops blinking under reduced motion and stays visible, so it still marks where the text is.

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
