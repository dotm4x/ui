---
'@rayscale/frontier': minor
---

**Breaking:** the component styles and the base rules of `styles.css` are in the `frontier` cascade
layer. Styles in no layer now win over them, a CSS reset included. With Tailwind CSS, declare
`@layer theme, base, frontier, components, utilities;` first. See the README.
