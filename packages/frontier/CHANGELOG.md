# @rayscale/frontier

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
