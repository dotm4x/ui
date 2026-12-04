# @rayscale/frontier

## 0.1.0-alpha.6

### Minor Changes

- d7510c8: Add `BottomNavigation`: a floating, translucent bar of destinations with a gliding highlight, an
  accessory action, and a way to shrink or leave while the page scrolls down.
- d4636eb: `ChoiceGrid.Item` can be a link: give it `href` and `aria-label`.
- 9d6e451: Add `ChoiceGrid`: cards to choose one of, with a highlight that glides between them.
- 09e3af8: Add the `Dice` icon, for picking something at random.
- 3057cae: Add `InfiniteCanvas` and `useInfiniteCanvas`: a surface to pan and zoom what is on it, with a
  background that follows the view and zoom controls.
- ab73916: The ring of `ColorPicker.Swatches` now travels to the color chosen. Add `getColorLabel` to name each
  color for assistive technologies.

### Patch Changes

- 97e22c0: The `Accordion` chevron no longer plays its animation on hover.
- e5007a2: `Button` grows one pixel per side on hover, and shrinks as much on press, instead of scaling by a
  percentage that made wide buttons spill over their neighbors.
- e5007a2: `Button` now plays its icon only when pressed, no longer on hover or focus.
- d4636eb: The moving surfaces of `ChoiceGrid` and `ColorPicker.Swatches` no longer follow items of another one
  nested inside them.
- 66e3e2c: `Combobox.Empty` no longer leaves a blank strip at the bottom of the popup when there are matches.
- 66e3e2c: The `Combobox` popup is now as wide as its field, not only as its text input.

## 0.1.0-alpha.5

### Patch Changes

- e2f35f0: `Popover`, `HoverCard`, `CursorCard`, `Tooltip`, and the suggestions of `MentionsInput` now show above a `Dialog` they are opened in, and no longer behind its blurred backdrop.

## 0.1.0-alpha.4

### Minor Changes

- d78b42b: Add `Banner`, `VoiceRecorder` to record voice notes with a live waveform, and `ModelViewer` to turn
  and zoom 3D models, with full view, hotspots, material variants, and AR, using
  `@google/model-viewer`. The `Mic`, `Stop`, and `Trash` icons are new.
- fa2ed49: Add `EmojiGrid`, a panel to find an emoji with search, categories, skin tones, and recent emoji, and
  `EmojiPicker`, a button that opens it. Both are built on Frimousse. Add the `Smile` icon.
- dd8d821: Add `Item`, `DescriptionList`, `Stat`, `InlineEdit`, and `PhoneInput`. `PhoneInput` offers every
  country, formats while typing, and gives numbers in E.164 form, using libphonenumber-js.
- d5bb325: Give every built-in icon an animation of its own, playable from code with `useIconAnimation`, in
  place of the generic movements. Add `MorphIcon`, which turns one icon into another,
  `createAnimatedIcon`, and the `Menu` icon. Media players, `CopyButton`, `PasswordInput`,
  `VoiceRecorder`, `ModelViewer`, and sorted data table columns turn their icons into one another;
  toasts, completed steps, statistics, and the file dropzone play theirs. `createIcon` no longer
  borrows the movement of a built-in icon with the same name.
- 29571df: Add `ImageCompare`, two pictures laid over each other with a divider that people drag
  sideways or up and down.
- 29571df: Add `ImageCropper`, a frame to move and zoom a picture, and `cropImage`, which cuts the chosen part.
- dd8d821: Add `AudioPlayer` and `VideoPlayer`, built on Video.js 10 and wavesurfer.js: a waveform, playlists,
  chapters, thumbnails, captions, quality, speeds, picture in picture, full screen, casting, live
  streams, and keyboard and touch controls. `useMediaPlayer` reads their state for controls of your own.
  `Slider` gains `buffered` to draw a loaded range, and the media icons are new.
- b738149: Rename `Mentions` to `MentionsInput`, and `TMentionsProps` to `TMentionsInputProps`. This breaks
  existing imports. Its CSS classes now start with `frontier-mentions-input`.
- 5d01695: Add `Meter`, a bar that shows how much of a known range an amount takes.
- 5d01695: Add `PasswordInput`, an input for a password with a button that shows and hides it.
- ded2e74: Add `QRCode`, with rounded, tiled, or square modules, styled corner markers, colors, and a logo,
  plus `qrCodeToSvg` and `qrCodeToImage` to export it. It encodes with uqr.
- 27b1ea2: Add `RichTextEditor`, an editor of formatted text that reads and writes Markdown, HTML, or JSON,
  with a toolbar, a selection menu, a `/` menu, tables, code blocks, images, and a source view. Add the
  `AlignCenter`, `AlignLeft`, `AlignRight`, `Eraser`, `Hyperlink`, `List`, `ListChecks`,
  `ListOrdered`, `Picture`, `Quote`, `Redo`, and `Strikethrough` icons.
- 4da8ad9: A tab of `Tabs` that holds only an icon or an emoji is now a circle. The category tabs of
  `EmojiGrid` are round too. Its emoji share a
  highlight that glides between them, and dragging over it no longer selects them as text.
- dd8d821: Add `SignaturePad`, to sign with a mouse, a finger, or a pen, with undo, clear, and form support,
  plus `signatureToSvg` and `signatureToImage` to turn the strokes into a picture. It draws with
  perfect-freehand. The `Undo` icon is new.
- 29571df: Add `Sortable`, a list that people put in order by dragging or with the keyboard, and the `GripVertical` icon.
- 5d01695: Add `TagsInput`, a field where people write several tags, each shown as a chip they can remove.
- 5d01695: Add `Toolbar`, which groups buttons, toggles, selects, menus, and other controls under one Tab stop.
- 29571df: Add `Tour`, a guided walk that lights up one element of the page at a time.

### Patch Changes

- 46efaf7: `Command` no longer leaves a blank strip under its results.
- 203ad95: `Slider` and `ColorPicker` follow the pointer without delay while dragged. A press on another point
  and the keyboard still glide.
- 53a5856: Size icons with a scale: add `--frontier-icon-size-inline`, `--frontier-icon-size-control`, and
  `--frontier-icon-size-standalone`. Icons inside controls are now 20 pixels instead of 24, and every
  component follows the same steps; a `size` given to an icon still wins. Open the `/` menu of
  `RichTextEditor` at the caret with an animation.
- 472291c: `Tabs` no longer slides a highlight behind the tab under the pointer or with the focus. Hovering a
  tab only changes the color of its text.

## 0.1.0-alpha.3

### Minor Changes

- 2e2cb52: **Breaking:** the component styles and the base rules of `styles.css` are in the `frontier` cascade
  layer. Styles in no layer now win over them, a CSS reset included. With Tailwind CSS, declare
  `@layer theme, base, frontier, components, utilities;` first. See the README.

### Patch Changes

- 7621bfb: New icons: `ArrowLeft`, `ClipboardList`, `Eye`, `EyeOff`, `Lightbulb`, `LogOut`, `MapPin`,
  `MessageCircle`, `PackageCheck`, `ShoppingCart`, `Store`, and `Truck`.
- 08097c0: `DataTable` takes `pageSizeLabel`, `getPageLabel`, `getSelectionLabel`, `noResultsLabel`, and
  `noResultsDescription`. It counts selected rows only with row selection enabled, and the page size
  list no longer breaks its numbers.
- a66abae: `ImageZoom` flies from what the thumbnail paints, with its padding, `object-fit`, and
  `object-position`, also under `StrictMode`. Its shadow follows the shape of a transparent picture.
- 6c17625: The horizontal `Stepper` no longer draws its steps over one another on narrow screens. Titles wrap,
  and the list scrolls when the steps do not fit.

## 0.1.0-alpha.2

### Minor Changes

- **Breaking:** `Drawer` is renamed to `Sheet`. Update the imports and the part names.

  New components: `AlertDialog`, `Carousel`, `Chart`, `ColorPicker`, `ColorSwatch`, `CreditCard`,
  `CursorCard`, `HoverCard`, `ImageZoom`, `InputGroup`, `InputOTP`, `Lightbox`, `Magnifier`,
  `Mentions`, `NumberField`, `Rating`, `Resizable`, `Stepper`, `Textarea`, and `Timeline`.

  Also: `Callout` can be dismissed, and `Dialog.Content` takes `initialFocus`.
