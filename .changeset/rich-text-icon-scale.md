---
'@rayscale/frontier': patch
---

Size icons with a scale: add `--frontier-icon-size-inline`, `--frontier-icon-size-control`, and
`--frontier-icon-size-standalone`. Icons inside controls are now 20 pixels instead of 24, and every
component follows the same steps; a `size` given to an icon still wins. Open the `/` menu of
`RichTextEditor` at the caret with an animation.
