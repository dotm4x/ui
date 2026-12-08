---
'@dotm4x/ui': patch
---

Size icons with a scale: add `--m4x-icon-size-inline`, `--m4x-icon-size-control`, and
`--m4x-icon-size-standalone`. Icons inside controls are now 20 pixels instead of 24, and every
component follows the same steps; a `size` given to an icon still wins. Open the `/` menu of
`RichTextEditor` at the caret with an animation.
