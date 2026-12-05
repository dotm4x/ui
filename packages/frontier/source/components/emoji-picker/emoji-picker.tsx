import type { MotionStyle } from 'motion/react'
import { type ButtonHTMLAttributes, forwardRef, useState } from 'react'

import { Smile } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { omitUndefined } from '../../internal/helpers/omit-undefined.js'
import { Button } from '../button/button.js'
import { EmojiGrid, type TEmojiGridProps } from '../emoji-grid/emoji-grid.js'
import { Popover } from '../popover/popover.js'

import './emoji-picker.css'

/** What the picker passes on to its {@link EmojiGrid}. */
type TEmojiPickerGridProps = Pick<
  TEmojiGridProps,
  | 'columns'
  | 'defaultSkinTone'
  | 'emojiDataUrl'
  | 'emojiVersion'
  | 'labels'
  | 'locale'
  | 'onEmojiSelect'
  | 'onSkinToneChange'
  | 'recentEmojis'
  | 'resolveEmojiData'
  | 'skinTone'
>

/** Props for a button that opens the emoji panel, in addition to native `button` attributes. */
export type TEmojiPickerProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  // The native handlers of drags and animations mean something else to the `Button` inside.
  | 'defaultValue'
  | 'onAnimationStart'
  | 'onDrag'
  | 'onDragEnd'
  | 'onDragStart'
  | 'style'
  | 'type'
  | 'value'
> &
  TEmojiPickerGridProps & {
    /**
     * Open state at the start, in uncontrolled mode.
     * @default `false`
     */
    defaultOpen?: boolean | undefined
    /** Emoji at the start, in uncontrolled mode. */
    defaultValue?: string | undefined
    /** Called when the panel asks to open or to close. */
    onOpenChange?: ((open: boolean) => void) | undefined
    /** Called with the emoji that people choose. */
    onValueChange?: ((emoji: string) => void) | undefined
    /** Whether the panel is open, in controlled mode. */
    open?: boolean | undefined
    /**
     * Name of the button, and of the panel. Defaults to `Choose an emoji`.
     * @default `'Choose an emoji'`
     */
    placeholder?: string | undefined
    /** Styles of the button. */
    style?: MotionStyle | undefined
    /** Chosen emoji in controlled mode. `null` means none. */
    value?: string | null | undefined
  } & {
    /**
     * What the button shows.
     * @default The emoji, or a face
     */
    children?: ButtonHTMLAttributes<HTMLButtonElement>['children'] | undefined
  }

/**
 * A button that shows the chosen emoji and opens an {@link EmojiGrid} to choose another. The panel
 * closes once people choose. It forwards its ref to the button.
 */
export const EmojiPicker = forwardRef<HTMLButtonElement, TEmojiPickerProps>(function EmojiPicker(
  {
    'aria-label': ariaLabel,
    children,
    className,
    columns,
    defaultOpen = false,
    defaultSkinTone = 'none',
    defaultValue,
    disabled = false,
    emojiDataUrl,
    emojiVersion,
    labels,
    locale,
    onEmojiSelect,
    onOpenChange,
    onSkinToneChange,
    onValueChange,
    open,
    placeholder = 'Choose an emoji',
    recentEmojis,
    resolveEmojiData,
    skinTone,
    style,
    value,
    ...props
  },
  ref,
) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const [internalValue, setInternalValue] = useState(defaultValue ?? null)
  // Kept here, so the tone lasts while the panel is closed.
  const [internalTone, setInternalTone] = useState(defaultSkinTone)
  const chosen = value === undefined ? internalValue : value
  const shown = !disabled && (open ?? internalOpen)
  const name = ariaLabel ?? placeholder

  function setOpen(next: boolean): void {
    if (open === undefined) {
      setInternalOpen(next)
    }

    onOpenChange?.(next)
  }

  return (
    <Popover open={shown} onOpenChange={setOpen}>
      <Popover.Trigger>
        <Button
          {...omitUndefined(props)}
          {...omitUndefined({ style })}
          ref={ref}
          aria-label={chosen ? `${name}: ${chosen}` : name}
          className={classNames('frontier-emoji-picker', className)}
          disabled={disabled}
          size="icon"
          variant="outline"
        >
          {children ?? chosen ?? <Smile aria-hidden="true" />}
        </Button>
      </Popover.Trigger>
      <Popover.Content align="start" aria-label={name} className="frontier-emoji-picker__popup">
        <EmojiGrid
          className="frontier-emoji-picker__grid"
          columns={columns}
          emojiDataUrl={emojiDataUrl}
          emojiVersion={emojiVersion}
          labels={labels}
          locale={locale}
          recentEmojis={recentEmojis}
          resolveEmojiData={resolveEmojiData}
          skinTone={skinTone ?? internalTone}
          onEmojiSelect={(emoji) => {
            if (value === undefined) {
              setInternalValue(emoji.emoji)
            }

            onEmojiSelect?.(emoji)
            onValueChange?.(emoji.emoji)
            setOpen(false)
          }}
          onSkinToneChange={(next) => {
            setInternalTone(next)
            onSkinToneChange?.(next)
          }}
        />
      </Popover.Content>
    </Popover>
  )
})
