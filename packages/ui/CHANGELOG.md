# @dotm4x/ui

## 2.1.2

### Patch Changes

- 31fe35b: `Tree` moves the current marker to the new row again, instead of redrawing it in place.
- 54bfd9f: `Tree` branches and `Sidebar.Submenu` opened by hand no longer play their entrance again when they are inserted back into the page, such as after a client-side navigation.

## 2.1.1

### Patch Changes

- ba80ad9: `InputGroup.Addon` now aligns an icon-only button with the addon inset instead of adding the button's internal padding on top of it.
- e6d520e: `SearchField` no longer submits an enclosing form twice when Enter triggers `onSubmit`.
- fcf9b35: `Tree` keeps its live reorder preview stable under the pointer and shows a single selection indicator that follows the row without duplicating or jumping during drag and layout changes.
- fcf9b35: `Tree` now keeps a tab stop when the focused node is removed, finds the first enabled row inside disabled branches, mirrors keyboard moving in RTL, and consumes other keys while moving.
- fcf9b35: `Tree` now lets nodes be moved inside leaf nodes, turning the leaf into a branch, with pointer and keyboard moving.
- fcf9b35: `Tree` now animates added and removed items with a smoothly resizing list, and its connectors grow from their branch point and retract on removal, respecting reduced motion.

## 2.1.0

### Minor Changes

- d0fdbaf: Add a `loading` state to `Button`: it keeps its label, smoothly shows a spinner before it, and blocks presses while an action runs.
- 995290b: Add `Countdown`, a timer that counts down to a target moment with rolling digits through `NumberFlow`, localized units, sizes, and an `onComplete` callback.
- 995290b: Add `Dial`, a rotary control for choosing a value in a range with pointer drag, keyboard support, RTL mirroring, formatting, validation, and a hidden form input.
- 995290b: Add `HoldButton`, a deliberate button that confirms after holding it for a duration, with pointer and keyboard hold, cancel on release or Escape, and reduced motion support.
- 995290b: Add `Kanban`, a board of columns and cards using `Sortable` for drag and keyboard reordering. Cards and columns can be reordered, cards move between columns, cards support custom content and actions, columns support WIP limits, collapse, search and filtering, optional counts, render virtualization, empty states, drag lifecycle callbacks, and controlled or uncontrolled CRUD helpers with built-in add, edit, and remove controls.
- 995290b: Add `MeterRing`, the circular counterpart of `Meter`, with sizes, variants, formatted values, and an accessible meter role.
- 995290b: Add `PinPad`, a numeric keypad with masked or visible digits, localized keys, enter and exit dot animations, and delete keys that remove one digit at a time.
- 995290b: Extend `Sortable` with a controller ref for `drop()` and the `announce`, `onGrabChange`, `onDragStart`, and `onDragEnd` props, so parent boards can own announcements, keyboard and pointer lifecycle, and release a picked-up item.
- d37ae7c: Add `SwipeButton`, an action whose handle is dragged across the track to confirm, with click and keyboard alternatives, `normal`, `danger`, and `success` confirmed tones, loading and disabled states, RTL support, and reduced motion.

### Patch Changes

- bf94f3a: Make an icon-only `CopyButton` use the square icon sizes of `Button` instead of the wider text sizes.
- 995290b: Raise the default `--m4x-opacity-disabled` token from 50% to 70%, so disabled and loading controls using it stay legible in light mode.

## 2.0.0

### Major Changes

- fbf42e0: **Breaking:** `HighlightEffect` is replaced by `Highlight`, a single surface that glides between elements marked with `data-highlighted`. Render `<Highlight />` as the first child of a positioned container and mark the active item instead of wrapping items in `HighlightEffect`. The new component accepts `selector`, `attributes`, and `followTargetShape` to choose its target and match its corners.
- 685b0ac: **Breaking:** `Textarea`, `InputGroup.Textarea`, and `Card` no longer accept an `autoSize` prop; they always grow and shrink smoothly with their content. Remove the prop from usages. `Composer.Input` now also grows and shrinks smoothly as its lines change.

### Minor Changes

- fbf42e0: The package now exposes category subpaths for `actions`, `agents`, `backgrounds`, `chat`, `content`, `effects`, `feedback`, `fields`, `illustrations`, `layout`, `navigation`, `overlays`, `selection`, and `text`, so imports can stay inside one group of components without loading the full entry point. The build no longer deletes generated icon files before running.
- fbf42e0: `Collapsible.Content` accepts `panelClassName` and `panelProps` so a consumer can style and label the animated panel that wraps the content. `Accordion` now builds on `Collapsible`, sharing its panel markup and behavior.
- 9ced533: `ContextMenu` now moves from its previous pointer position to the new one when you right-click somewhere else while it is open, instead of jumping there. Group menus in `ContextMenu.Areas` to share one traveling popup between areas with different options, resizing and swapping the content in place; `TabStrip` uses it so its tab menus travel and swap between tabs.
- eb16496: A `Dialog` behind a nested dialog now scales inward and blurs while the nested dialog is open, matching the stacked-surface behavior.
- 685b0ac: `RichTextEditor`'s selection menu now appears as an animated floating surface, and its address form shares that surface instead of appearing statically.
- fbf42e0: `SectionRail` is a vertical dot navigator for long content. Give it `items` with an `id` and `label`, plus optional `description` and `meta`; use `activeId` or `defaultActiveId` and `onSelect` to follow the current section. Hovering or focusing a dot moves a shared highlight and preview card to it, with `side` and `formatCount` controlling the preview. It forwards its ref to the nav element, and its default label and count are localized.
- 685b0ac: `ToggleGroup` now moves a shared highlight between its options on hover and keyboard focus.
- 516f36c: Add row actions, connector lines, single and multiple selection with the sliding rail, and pointer/keyboard moving to `Tree`, plus the `moveTreeNode` helper and shared internal drag primitives used by `Tree`, `Sortable`, and `TabStrip`.

### Patch Changes

- b9aeb15: Fix interaction, form, accessibility, motion and localization issues across components found in the audit: state and event handling in `SearchField`, `TagsInput`, `RichTextEditor`, `MentionsInput`, `ImageZoom`, `Resizable`, `Tabs`, `BottomNavigation`, `Tree`, `ChoiceGrid`, `Composer`, `AudioPlayer`, `Waveform`, `InfiniteCanvas`, `VoiceRecorder`, `ClickEffect`, `ModelViewer`, `Pagination`, `Stepper`, `Trace`, `Button`, `Chart`, `ColorPanel`, `DateRangePicker`, `FileUpload` and `Tour`; reduced-motion styles; and localized/default accessible text in `SectionRail`, `FileUpload`, `DataTable`, `CreditCard`, `Lightbox`, `AvatarGroup`, `QRCode`, `ImageCompare`, `TimePicker` and `ColorPanel`.
- fbf42e0: `SearchField` no longer submits and `ColorPanel` no longer commits its value when Enter confirms composed text from an input method.
- fbf42e0: The package now targets ES2023 and uses modern array methods (`toSorted`, `toReversed`) internally, avoiding extra array copies.
- fbf42e0: Stacked `NavigationMenu` menus stagger every item in browsers that support `sibling-index()`, instead of stopping after the seventh item.

## 1.0.1

### Patch Changes

- `Rating` now uses `--m4x-color-warning` for its filled state so it follows the active theme.
- Updated dependencies (`@lexical/*`, `lexical`, `@videojs/react`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `libphonenumber-js`, and `shiki`) and raised the optional `three` peer range to `^0.187.0`.

## 1.0.0

### Major Changes

- The first stable release. From here on the API follows semantic versioning: a breaking change waits for the next major version, a new component, prop, token, or export comes in a minor one, and a fix in a patch.

### Minor Changes

- 5ab24b3: Adds 1048 icons drawn in the house style, each with its own animation, so the set now covers every meaning Lucide has: new `square-*`, `circle-*`, `file-*`, `folder-*`, `user-*`, `book-*`, `hand-*`, `person-*`, `zodiac-*`, `calendar-*`, `chart-*`, `git-*`, `message-*`, `list-*`, `table-*`, `globe-*`, `shield-*` and other families, plus objects, food, vehicles, currencies, and signs such as `infinity` and `signal-*`. Icons that already carried a Lucide meaning, such as `kanban`, `scan`, `box`, and `globe`, now also answer to the Lucide name in `aliases`.
- 906b18e: `PhoneInput` takes `flags`. Set it to `false` to leave the flags out of the field and the list of countries.
- c0ab2f6: Themes can now restyle more of the interface. New variables, each read by the components it belongs to: `--m4x-blur-floating` softens what is behind menus, popovers, dialogs, sheets, tooltips, and toasts, and is off for people who prefer less transparency; `--m4x-opacity-hover`, `--m4x-opacity-pressed`, and `--m4x-opacity-disabled` set how strongly controls show those states; `--m4x-image-primary` lays a gradient over primary fills (buttons, badges, checkboxes, switches, sliders, progress, the selected day, the current step); `--m4x-image-background` lays a picture behind a page that paints it; `--m4x-font-family-display` sets the face of headings and titles; `--m4x-color-link` colors links; and `--m4x-color-selection` colors selected text. All keep the look of the default theme until a theme says otherwise. The unavailable look of controls is now one value instead of a different one in each.
- 3a589d9: `AboutDialog` is the About window of an application: name, version, links, credits, license, and troubleshooting information, each row shown when it has its data.
- ed595db: The agent components show what an assistant does in a conversation. `Trace` is their base: an entry with a status, a title, and a detail that opens, which `Reasoning`, `ToolCall`, `Steps`, and `Sources` fill with their own content and motion. `Plan`, `Approval`, `Questionnaire`, `Checkpoint`, and `RunStatus` show what it intends, asks, and where it is, with state changes that move smoothly. `Citation`, `Diff`, `TerminalOutput`, `ContextMeter`, and `ModelPicker` show its sources, its changes, its commands, its memory, and the model that answers.
- 852cd13: `AutoSize` is now a component of the effects: it animates the height, the width, or both of a box to follow its content, and the other components use it too.

  **Breaking:** `AutoHeight` is gone. Use `AutoSize`, which follows the height by default and has no wrapper element around it.

- 76dc99b: `Conversation`, `Message`, and `Composer` add the first chat components. `Conversation` follows the latest message with motion until someone scrolls up. `Message` shows content as extensible parts, enters and exits the conversation, and highlights its actions as focus moves. `Composer` sends with Enter, takes attachments, and transitions into a stop button while an answer is on its way. They carry no idea of who answers, so they serve a chat between people as well as one with an assistant.
- 873d755: `CodeBlock` takes tabs: `CodeBlock.Tabs`, `CodeBlock.TabList`, `CodeBlock.Tab`, and `CodeBlock.Panel` show several codes in one block, with the tabs in its header, and only the panel moves when one is chosen.
- 08ccfc7: `Command` has a new look: the search and a footer on the frame, and the list on a panel set into it.
  `Command.Footer` is new, and the dialog shows it by default. The first command is highlighted, so
  Enter runs it, and what is named after the query comes before what only mentions it.
- bb7af2d: Adds the `--m4x-color-on-danger` token for the text of a danger button, so a theme can change it. Its value is unchanged: white in both modes.
- aa44383: **Breaking:** the default theme is `data-theme="default"`, not `data-theme="m4x"`. Set that attribute to bring it back inside a region. Its catalog entry is `default` too.
- 7025d82: `Dialog` takes `Dialog.Pages`, `Dialog.Page`, and `Dialog.PageTrigger`: pages that slide over each other inside the dialog, with a back button, as in a settings or About window.
- dbc8277: `Sheet.Content` and `ScrollArea` accept `fill` to make their content fill the available height.
- 1fe7866: `Header` has a `floating` mode: a centered pill that stays at the top, with its menu panel growing out of its bottom edge. Its appearance is set by four props: `surface` (`solid`, `glass`, or `transparent`), `blur`, `elevation`, and `radius`. `useHeaderScroll` exposes the scroll state of a `dynamic` header to custom markup.
- eae0e34: Icons take the weight of their stroke from `--m4x-icon-stroke`, which defaults to `2`. A theme can make every icon thinner or bolder, and the shapes keep their form.
- b4db747: `@dotm4x/ui/icons` is new: the icon components alone, to look them up by name without bringing the
  rest of the library. Importing icons from `@dotm4x/ui` works as before.
- 7025d82: `Item` builds settings lists: `Item.Group` takes `variant="boxed"`, `title`, and `description`; `Item` takes `pressable`, so pressing the row presses its control; and `Item.Value` and `Item.Indicator` end a row with a value or an icon.
- 20b3ff5: Five more layout components: `Center`, `Spacer` (takes the room that is left in a row), `Split` (a narrow side beside a wide page, stacked when narrow), `AspectRatio`, and `Sticky`.

  **Breaking:** the `Split` icon is now `SplitIcon`, so the name belongs to the new component.

- 523f749: **Breaking:** the language of a component now comes only from `LocaleProvider`. The `labels` prop is
  gone from `AudioPlayer`, `VideoPlayer`, `ModelViewer`, `InlineEdit`, `PhoneInput`, `RichTextEditor`,
  `SignaturePad`, `VoiceRecorder`, `Tour`, `EmojiGrid`, and `EmojiPicker`, and so are their `*Labels`
  types. `EmojiGrid`, `EmojiPicker`, and `PhoneInput` no longer take `locale`.

  Wrap them in `<LocaleProvider locale="es">` instead.

- bb7af2d: Adds loop duration tokens for decorative animations: `--m4x-duration-loop-quick` (1s), `--m4x-duration-loop-steady` (2.5s), `--m4x-duration-loop-slow` (5s), and `--m4x-duration-loop-ambient` (7s). The shine, shimmer, guide frame beam, cursor blink, and characters background use them, and the theme editor's motion presets set them.
- 76dc99b: `Markdown` shows Markdown text with the components of the library: headings, emphasis, links, lists with tasks, quotes, tables, images, and highlighted code. It never writes HTML and refuses addresses that run code, so a text from anyone can be shown. Set `streaming` while an answer arrives so what is still open at the end is shown closed, and pass `components` to show any element your way.
- 4d91010: `Menubar` takes a `fill` prop that makes the bar span the width of its container. The menus keep their size, and the extra room is left after them.
- 22aaf51: The options of `Select` and `Combobox` take a `description`, shown under their label.
- 06a71e5: Select, Combobox, Field, Command, and Toolbar type their props from the HTML element they render and their own props, not from Base UI. Breaking: `Field.Label` no longer takes `nativeLabel`; passing `render` makes it a non-native label by itself.
- 4cc36dd: `Quote` groups semantic quotations with optional authors, details, and cited sources for testimonials and editorial content.
- 6a4ecd3: `RadioGroup.Item` takes `children`, a group of options shown under it while it is chosen. It opens and closes with the same animation as a tree group, and its choices are kept while it is closed, but are disabled, so they do not reach the form. The Home and End keys stay within each group.
- 21db3ec: `LensEffect` is gone: it did what `Magnifier` does. To magnify a picture, use `Magnifier`.
- ec5b8d9: Breaking: `asChild` is replaced by `render` on `Button`, `ChoiceGrid.Item`, and `ChoiceList.Item`. Pass the element to render, such as `<Button render={<a href="/docs" />}>Docs</Button>`; the component's children become its content.
- 06c2508: `SearchField` is a search input with a search icon, a clear button that Escape also triggers, a spinner while results load, and a key hint shown while it is empty. `Enter` calls `onSubmit`. The theme catalog, the playground, and the icon gallery use it.
- 6e2655d: `Select` takes `Select.Media`, an icon or a picture at the start of an option, and `Select.Search`, a search field at the top of the list that filters the options. `Select.Item` takes a `label` for the text the search matches.
- 9a2faa1: Themes can set `--m4x-radius-surface` and `--m4x-radius-overlay` independently of field corners. Containers and popups use these roles, with inset controls following the surrounding curves.
- 4cc36dd: **Breaking:** Icon glyphs and icon utilities are no longer exported from `@dotm4x/ui`. Import them from `@dotm4x/ui/icons`; the `HeadingIcon` and `SplitIcon` names become `Heading` and `Split`, and `Quote` names the icon there while the root `Quote` is the component.
- b0a3ae4: `Sheet.Content` takes `floating`, which lifts the sheet off its edge as a card, with a border, a shadow, and rounded corners. Its `surface`, `blur`, `elevation`, and `radius` take the header's values.
- 568abcb: `ShortcutsDialog` shows the keyboard shortcuts of an application, in groups and with a search by name or keys.
- 78e4a5b: `Sidebar` takes `overlay`, which floats the expanded sidebar over the page instead of pushing it aside. The page keeps room for the collapsed rail, so opening and closing never moves the content.
- 93de38d: Badge, Pagination, CodeBlock, and Item accept `size="large"`, so every component with sizes offers `small`, `medium`, and `large`.
- e9204d8: `SkipLink` is a link shown only while focused, to jump over the navigation to the content.
- 998c1f0: Buttons, toggles, checkboxes, pagination controls, and toolbar links share the `--m4x-radius-action` corner radius. Material rounds these controls fully, and the theme editor exposes the action radius independently of fields.
- 7ab1723: `TabStrip` is a row of tabs that people put in order by dragging them or with Alt and the arrow keys. Its tabs have an icon, can be pinned, joined in groups, and closed alone or with the others, from their context menu, and a button after them creates a new one.
- d5571c0: `TabStrip.Tab` accepts `preview` content for a card that follows the hovered tab. Tab actions remain in the context menu, and clicking a tab selects it without opening the preview.
- 76dc99b: `Typing` shows that someone, or an assistant, is writing an answer, with three dots that rise in turn and stop for people who ask for reduced motion. It can carry text, such as `Ada is typing`, and is announced as a status.
- 4bdab35: New typography components, `Heading`, `Text`, and `Paragraph`, and layout components, `Stack`, `Inline`, `Grid`, and `Container`.

  **Breaking:** the letters-that-grow-bolder effect `TextWeight` is now `TextWeightHover`, and the `Heading` icon is now `HeadingIcon`, so the names belong to the new components.

  New tokens: `--m4x-container-*` for the widths of `Container`, and `--m4x-font-size-display`, `--m4x-line-height-display`, and `--m4x-letter-spacing-display`. Wrappers inside components that only arranged their children no longer carry a class of their own.

- aa84685: `WelcomeDialog` welcomes people to an application in a few steps: it opens once, remembers it, and can hand over to a `Tour`.

### Patch Changes

- 2042d6a: `AutoSize` no longer overshoots when its content changes size. It uses a critically damped spring by default, so the size settles without bouncing. Pass `transition` to choose another.
- 4d2dcbc: The items of a `Menubar` menu now arrive one after another when the menu opens, as they do in `Select`, `Combobox`, and the other menus. The entrance looked for the popup one level too high inside the menubar, so it never ran.
- bfa29a9: `Chart` and `InputOTP` no longer depend on `d3-array`, `d3-scale`, `d3-shape`, or `input-otp`. They behave as before, with the same paths, ticks, and slots, and weigh much less in your bundle.
- b697141: `Resizable` no longer depends on `react-resizable-panels`. Panels, handles, sizes in `%`, `px`, `rem`, `em`, `vh`, and `vw`, collapsing, `defaultLayout`, `onLayoutChange`, and `onResize` work as before, with the same keyboard keys and the same limits when dragging.
- 48aaf40: `SignaturePad` no longer depends on `perfect-freehand`. Its strokes have the same outline as before.
- f94d242: `AudioPlayer` and `VoiceRecorder` no longer depend on `wavesurfer.js`. The wave looks and seeks as before, and a voice note is recorded the same way.
- a79459c: `AnimatedHighlight` no longer glides from where it was last shown when it reappears. Items that get highlighted after a pause now appear at their own position, and moving between items still animates.
- 83ffbb4: Two new icons: `Mcp`, a plug on its way into a socket, and `Skill`, an open book with a spark.
- 26e06ce: `Avatar.Image` shows its picture when it finished loading before the page came alive, instead of keeping the fallback.
- c373db5: The check of a chosen `ChoiceGrid` or `ChoiceList` item grows into place instead of appearing at once.
- c2345ce: `Collapsible` and `Accordion` open their content out of a blur with a fading bottom edge, over the enter duration, and close it faster. Under reduced motion the height changes at once and only the fade plays. Tree and sidebar groups keep their own staggered animation.
- 22aaf51: The search field of `Command.Dialog` takes the focus as the palette opens, so `Enter` works at once.
- 06a71e5: `Command`'s `onItemSelect` receives the chosen item, as its type said it should not. Existing handlers keep working.
- 40418db: `EmojiGrid` shows its skin tones as a `ChoiceList`. `ChoiceList.Item` takes an `indicator`, which replaces the check of the chosen row, or hides it with `null`. A category heading of `EmojiGrid` no longer lets the row above show over it.
- 9ac447e: `Button` no longer shows an inset highlight along the top of primary and danger buttons.
- 3a589d9: The moving highlight sits exactly on rows inside a bordered box and copies each of their four corners, and the rows of boxed lists answer to the arrow keys, Home, and End.
- 3460f88: In groups with a moving highlight, such as sidebars, trees, calendars, and navigation menus, the highlight alone shows keyboard focus, without a ring on top of it. `TableOfContents` highlights the focused link too.
- 22aaf51: The lists of `Select` and `Combobox` open at their full height, and then follow the height of the results with an animation as the query changes.
- fc2d503: The augmented reality button of `ModelViewer` reads "View in AR" instead of "View in your space".
- bb7af2d: Transitions and one-shot animations of the guide frame, click, particles, shine, text highlight, and sidebar use the motion tokens instead of fixed durations and curves. The sidebar collapse is now 360ms instead of 400ms, and the effects that used a fixed curve now use the emphasized curve.
- d2120a7: Options with a `description` in `Select` and `Combobox` no longer overlap in a long list, and have more room above, below, and between their two lines.
- 2b45beb: `RichTextEditor` no longer fails to hydrate on a server-rendered page: its placeholder is drawn after the page is alive.
- 30ddab3: The body of `Sheet` and the playlist of `AudioPlayer` scroll in a `ScrollArea`, with blurred edges and a scrollbar of the theme. The blur reads `--m4x-blur-subtle`, reaches less far by default, and leaves what has the focus sharp.
- 568abcb: With `edgeEffect="blur"`, `ScrollArea` blurs content made of groups row by row, instead of a whole group at once.
- c373db5: `SegmentedControl` draws its rail with the field background, like the other controls, and its selected item stands out from it in both modes.
- 7025d82: The list of a `Select` is never narrower than its options need under a small trigger, and `Select` and `Combobox` lists no longer grow from nothing when they open after being kept closed.
- d625f8e: `Select` shows the whole label when a longer option replaces a shorter one, instead of cutting it off.
- dbc8277: `Sidebar` fills the available height in its mobile sheet, keeping bottom content in place.
- 549b15c: `Sidebar` in the mobile sheet drops its desktop frame, so its footer is no longer cut off at the bottom of the screen.
- 78e4a5b: In a collapsed `Sidebar`, rows with a badge keep the width of the icon, so their hover highlight no longer runs past the rail. The sidebar's tooltips share one `TooltipGroup`, so moving between icons switches the tooltip without a delay.
- 4b27d0a: `Sidebar` opens and closes smoothly: it eases in and out, its icons stay where they are while only
  the width moves, and the labels return once there is room for them. The
  collapsed rail is 3.5rem wide, so each icon sits in its middle.
- 78e4a5b: The submenu of `Sidebar` no longer remounts when the sidebar opens or closes, so its chevron fades in beside the label instead of appearing over the folder icon for a frame.
- d5571c0: `Sortable` and `TabStrip` items settle back into their reordered position smoothly when a drag ends.
- 2f4592d: `Sortable` keeps an item inside the list while it is dragged, instead of letting it leave the edges and spring back.
- af5f0c3: Selected text uses the theme's text and highlight colors in both color modes.
- bb7af2d: The blinking cursor of `TextTyping` stops blinking under reduced motion and stays visible, so it still marks where the text is.
- 1c05db1: Buttons, fields, cards, and floating controls respect the theme's shadow and focus settings. Tooltips and selection indicators also respect its border widths.
- fbbf006: `TiltEffect` feels three dimensional: it tips up to the whole of `max`, now 18 degrees by default, lifts,
  floats what is inside over its surface, and casts a shadow.
- 3a589d9: The hover highlight of `Table` rows, and of the rows of a boxed `Item.Group`, travels from one row to the next. `Item.Set` holds several boxed groups and moves one highlight over all of them.

## 0.1.0-alpha.14

### Minor Changes

- 9a2faa1: Themes can set `--m4x-radius-surface` and `--m4x-radius-overlay` independently of field corners. Containers and popups use these roles, with inset controls following the surrounding curves.
- 998c1f0: Buttons, toggles, checkboxes, pagination controls, and toolbar links share the `--m4x-radius-action` corner radius. Spark rounds these controls fully, and the theme editor exposes the action radius independently of fields.

### Patch Changes

- 9ac447e: `Button` no longer shows an inset highlight along the top of primary and danger buttons.
- af5f0c3: Selected text uses the theme's text and highlight colors in both color modes.
- 1c05db1: Buttons, fields, cards, and floating controls respect the theme's shadow and focus settings. Tooltips and selection indicators also respect its border widths.

## 0.1.0-alpha.13

### Minor Changes

- `Sheet.Content` and `ScrollArea` accept `fill` to make their content fill the available height.
- 4cc36dd: `Quote` groups semantic quotations with optional authors, details, and cited sources for testimonials and editorial content.
- 4cc36dd: **Breaking:** Icon glyphs and icon utilities are no longer exported from `@dotm4x/ui`. Import them from `@dotm4x/ui/icons`; the `HeadingIcon` and `SplitIcon` names become `Heading` and `Split`, and `Quote` names the icon there while the root `Quote` is the component.
- d5571c0: `TabStrip.Tab` accepts `preview` content for a card that follows the hovered tab. Tab actions remain in the context menu, and clicking a tab selects it without opening the preview.

### Patch Changes

- `Sidebar` fills the available height in its mobile sheet, keeping bottom content in place.
- d5571c0: `Sortable` and `TabStrip` items settle back into their reordered position smoothly when a drag ends.

## 0.1.0-alpha.12

### Minor Changes

- ed595db: The agent components show what an assistant does in a conversation. `Trace` is their base: an entry with a status, a title, and a detail that opens, which `Reasoning`, `ToolCall`, `Steps`, and `Sources` fill with their own content and motion. `Plan`, `Approval`, `Questionnaire`, `Checkpoint`, and `RunStatus` show what it intends, asks, and where it is, with state changes that move smoothly. `Citation`, `Diff`, `TerminalOutput`, `ContextMeter`, and `ModelPicker` show its sources, its changes, its commands, its memory, and the model that answers.
- 76dc99b: `Conversation`, `Message`, and `Composer` add the first chat components. `Conversation` follows the latest message with motion until someone scrolls up. `Message` shows content as extensible parts, enters and exits the conversation, and highlights its actions as focus moves. `Composer` sends with Enter, takes attachments, and transitions into a stop button while an answer is on its way. They carry no idea of who answers, so they serve a chat between people as well as one with an assistant.
- 76dc99b: `Markdown` shows Markdown text with the components of the library: headings, emphasis, links, lists with tasks, quotes, tables, images, and highlighted code. It never writes HTML and refuses addresses that run code, so a text from anyone can be shown. Set `streaming` while an answer arrives so what is still open at the end is shown closed, and pass `components` to show any element your way.
- 7ab1723: `TabStrip` is a row of tabs that people put in order by dragging them or with Alt and the arrow keys. Its tabs have an icon, can be pinned, joined in groups, and closed alone or with the others, from their context menu, and a button after them creates a new one.
- 76dc99b: `Typing` shows that someone, or an assistant, is writing an answer, with three dots that rise in turn and stop for people who ask for reduced motion. It can carry text, such as `Ada is typing`, and is announced as a status.

### Patch Changes

- 2f4592d: `Sortable` keeps an item inside the list while it is dragged, instead of letting it leave the edges and spring back.

## 0.1.0-alpha.11

### Minor Changes

- 4d91010: `Menubar` takes a `fill` prop that makes the bar span the width of its container. The menus keep their size, and the extra room is left after them.

### Patch Changes

- d625f8e: `Select` shows the whole label when a longer option replaces a shorter one, instead of cutting it off.
- 549b15c: `Sidebar` in the mobile sheet drops its desktop frame, so its footer is no longer cut off at the bottom of the screen.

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
