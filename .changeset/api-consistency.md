---
'@rayscale/frontier': patch
---

Breaking changes that make the component APIs consistent:

- Compound components are used by their name: the `.Root` aliases are gone, except on `AudioPlayer`
  and `VideoPlayer`, where `.Root` is a different thing.
- What something means is `variant` everywhere (`tone` and `color` are gone), and an error is
  `danger`, including `toast.danger`. The shape of `Progress` is now `shape`.
- Sizes are `small`, `medium`, and `large`.
- `SegmentedControl` and `FileUpload` call `onValueChange`. `Tooltip` takes `side` and `openDelay`.
  The material variant of `ModelViewer` is `materialVariant`.
- Free colors, radii, thicknesses, and spacings are gone from `Meter`, `Progress`, `Separator`,
  `Skeleton`, `Chart`, `ColorPicker`, and `AvatarGroup`: the theme decides them.
- `Button` rejects props it does not know, and forwards its ref, as do `Badge`, `Avatar`,
  `AvatarGroup`, `Spinner`, `Skeleton`, `Separator`, `Progress`, and the parts of `Dialog`,
  `Sheet`, and `Popover`.
- `Pagination` and `ModelViewer` work uncontrolled with `defaultPage` and `defaultMaterialVariant`.
