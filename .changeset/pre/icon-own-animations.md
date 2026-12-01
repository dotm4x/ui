---
'@rayscale/frontier': minor
---

Give every built-in icon an animation of its own, playable from code with `useIconAnimation`, in
place of the generic movements. Add `MorphIcon`, which turns one icon into another,
`createAnimatedIcon`, and the `Menu` icon. Media players, `CopyButton`, `PasswordInput`,
`VoiceRecorder`, `ModelViewer`, and sorted data table columns turn their icons into one another;
toasts, completed steps, statistics, and the file dropzone play theirs. `createIcon` no longer
borrows the movement of a built-in icon with the same name.
