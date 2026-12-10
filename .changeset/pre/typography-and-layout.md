---
'@dotm4x/ui': minor
---

New typography components, `Heading`, `Text`, and `Paragraph`, and layout components, `Stack`, `Inline`, `Grid`, and `Container`.

**Breaking:** the letters-that-grow-bolder effect `TextWeight` is now `TextWeightHover`, and the `Heading` icon is now `HeadingIcon`, so the names belong to the new components.

New tokens: `--m4x-container-*` for the widths of `Container`, and `--m4x-font-size-display`, `--m4x-line-height-display`, and `--m4x-letter-spacing-display`. Wrappers inside components that only arranged their children no longer carry a class of their own.
