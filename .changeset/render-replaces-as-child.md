---
'@dotm4x/ui': minor
---

Breaking: `asChild` is replaced by `render` on `Button`, `ChoiceGrid.Item`, and `ChoiceList.Item`. Pass the element to render, such as `<Button render={<a href="/docs" />}>Docs</Button>`; the component's children become its content.
