---
'@dotm4x/ui': minor
---

Select, Combobox, Field, Command, and Toolbar type their props from the HTML element they render and their own props, not from Base UI. Breaking: `Field.Label` no longer takes `nativeLabel`; passing `render` makes it a non-native label by itself.
