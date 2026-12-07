---
'@rayscale/frontier': minor
---

Breaking: `Tour` takes `Tour.Step` children instead of the `steps` prop. A step's `description` is now
its children, and the `TourStep` type is replaced by `TourStepProps`.
