---
'@dotm4x/ui': patch
---

`Collapsible` and `Accordion` open their content out of a blur with a fading bottom edge, over the enter duration, and close it faster. Under reduced motion the height changes at once and only the fade plays. Tree and sidebar groups keep their own staggered animation.
