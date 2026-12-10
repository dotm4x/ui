---
'@dotm4x/ui': minor
---

**Breaking:** the language of a component now comes only from `LocaleProvider`. The `labels` prop is
gone from `AudioPlayer`, `VideoPlayer`, `ModelViewer`, `InlineEdit`, `PhoneInput`, `RichTextEditor`,
`SignaturePad`, `VoiceRecorder`, `Tour`, `EmojiGrid`, and `EmojiPicker`, and so are their `*Labels`
types. `EmojiGrid`, `EmojiPicker`, and `PhoneInput` no longer take `locale`.

Wrap them in `<LocaleProvider locale="es">` instead.
