---
'@rayscale/frontier': minor
---

**Breaking:** exported types lose their `T` prefix: `TButtonProps` is now `ButtonProps`, and so on
for every type. Three also change name: `TCast` is `CharacterCast`, `TEmojiDataResolver` is
`EmojiResolver`, and `TSortableContext` is `SortableState`.
