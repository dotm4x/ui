import type {
  EmojiPickerListCategoryHeaderProps,
  EmojiPickerListComponents,
  EmojiPickerListEmojiProps,
  EmojiPickerListRowProps,
} from 'frimousse'
import type { ReactElement } from 'react'

function CategoryHeader({ category, ...props }: EmojiPickerListCategoryHeaderProps): ReactElement {
  return (
    <div {...props} className="frontier-emoji-grid__heading">
      {category.label}
    </div>
  )
}

function Row(props: EmojiPickerListRowProps): ReactElement {
  return <div {...props} className="frontier-emoji-grid__row" />
}

function Emoji({ emoji, ...props }: EmojiPickerListEmojiProps): ReactElement {
  return (
    <button
      {...props}
      className="frontier-emoji-grid__emoji"
      data-highlighted={emoji.isActive || undefined}
      type="button"
    >
      {emoji.emoji}
    </button>
  )
}

/** The pieces of the list, with the classes of the grid. Made once, so the list keeps them. */
export const listComponents: EmojiPickerListComponents = { CategoryHeader, Emoji, Row }
