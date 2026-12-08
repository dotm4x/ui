---
'@dotm4x/ui': minor
---

**Breaking:** the component styles and the base rules of `styles.css` are in the `m4x` cascade
layer. Styles in no layer now win over them, a CSS reset included. With Tailwind CSS, declare
`@layer theme, base, m4x, components, utilities;` first. See the README.
