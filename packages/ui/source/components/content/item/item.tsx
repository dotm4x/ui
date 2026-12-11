import { useRender } from '@base-ui/react/use-render'
import {
  forwardRef,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  useId,
} from 'react'

import { ChevronRight, ExternalLink } from '../../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'

import './item.css'
import '../../internal/styles/mirrored.css'

/** Look of an item: on the page, in a border, or on a tinted surface. */
export type ItemVariant = 'plain' | 'outline' | 'muted'

export type ItemRootProps = HTMLAttributes<HTMLElement> & {
  /**
   * Defaults to `plain`.
   * @default `'plain'`
   */
  variant?: ItemVariant | undefined
  /**
   * Defaults to `medium`.
   * @default `'medium'`
   */
  size?: 'small' | 'medium' | 'large' | undefined
  /** Element to render instead of a `div`, such as a link that makes the whole item go somewhere. */
  render?: ReactElement | undefined
  /**
   * Pressing anywhere on the row presses the control in `Item.Actions`: it flips a switch or a
   * checkbox, opens a select, or moves to a field. Use it only when the row has one control.
   * @default `false`
   */
  pressable?: boolean | undefined
}

export type ItemGroupProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  /**
   * `boxed` draws the rows as one box with lines between them, as a settings panel does.
   * @default `'plain'`
   */
  variant?: 'boxed' | 'plain' | undefined
  /** Heading over the group, which also names it. */
  title?: ReactNode | undefined
  /** Detail under that heading. */
  description?: ReactNode | undefined
}

export type ItemIndicatorProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /**
   * `next` for a row that opens something, `external` for one that leaves the application.
   * @default `'next'`
   */
  type?: 'external' | 'next' | undefined
}

export type ItemPartProps = HTMLAttributes<HTMLDivElement>

const Root = forwardRef<HTMLElement, ItemRootProps>(function ItemRoot(
  { className, onClick, pressable = false, render, size = 'medium', variant = 'plain', ...props },
  ref,
) {
  function handleClick(event: MouseEvent<HTMLElement>): void {
    onClick?.(event)

    const row = event.currentTarget
    const target = event.target as Element

    // A popup of the control is elsewhere in the page, and a control answers for itself.
    if (
      !pressable ||
      event.defaultPrevented ||
      !row.contains(target) ||
      target.closest(interactive)
    ) {
      return
    }

    const control = row.querySelector<HTMLElement>(
      '.m4x-item__actions :is(input, button, textarea, select):not(:disabled, [type="hidden"], [aria-hidden="true"])',
    )

    if (control?.matches('[role="combobox"]:not(input), [aria-haspopup]:not(input)')) {
      // A select opens as the pointer goes down on it, not on a click.
      control.focus()
      control.dispatchEvent(new window.MouseEvent('mousedown', { bubbles: true }))
    } else if (control?.matches('textarea, input:not([type="checkbox"], [type="radio"])')) {
      control.focus()
    } else {
      control?.click()
    }
  }

  return useRender({
    defaultTagName: 'div',
    ref,
    ...(render && { render }),
    props: {
      ...props,
      onClick: handleClick,
      className: classNames(
        'm4x-item',
        `m4x-item--${variant}`,
        `m4x-item--${size}`,
        pressable && 'm4x-item--pressable',
        className,
      ),
    },
  })
})

// What takes its own press, so the row leaves it alone.
const interactive = 'a, button, input, select, textarea, label, [role="button"], [role="slider"]'

function part(name: string) {
  return forwardRef<HTMLDivElement, ItemPartProps>(function ItemPart({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={classNames(name, className)} />
  })
}

const Group = forwardRef<HTMLDivElement, ItemGroupProps>(function ItemGroup(
  { className, description, title, variant = 'plain', ...props },
  ref,
) {
  const id = useId()
  const list = (
    <div
      {...props}
      ref={ref}
      className={classNames(
        'm4x-item-group',
        variant === 'boxed' && 'm4x-item-group--boxed',
        className,
      )}
    />
  )

  if (!title && !description) {
    return list
  }

  return (
    <div aria-labelledby={title ? id : undefined} className="m4x-item-section" role="group">
      <div className="m4x-item-section__header">
        {title && (
          <div className="m4x-item-section__title" id={id}>
            {title}
          </div>
        )}
        {description && <div className="m4x-item-section__description">{description}</div>}
      </div>
      {list}
    </div>
  )
})

const Indicator = forwardRef<HTMLSpanElement, ItemIndicatorProps>(function ItemIndicator(
  { className, type = 'next', ...props },
  ref,
) {
  const Icon = type === 'next' ? ChevronRight : ExternalLink

  return (
    <span
      {...props}
      aria-hidden="true"
      className={classNames('m4x-item__indicator', className)}
      ref={ref}
    >
      <Icon className={type === 'next' ? 'm4x-mirrored' : undefined} />
    </span>
  )
})
const Media = part('m4x-item__media')
const Content = part('m4x-item__content')
const Title = part('m4x-item__title')
const Description = part('m4x-item__description')
const Actions = part('m4x-item__actions')
const Value = part('m4x-item__value')

type ItemRootComponent = typeof Root

export interface ItemComponent extends ItemRootComponent {
  /** A list of items, separated by lines. */
  Group: typeof Group
  /** An icon, an avatar, or a picture at the start. */
  Media: typeof Media
  /** The title and description, which take the room that is left. */
  Content: typeof Content
  /** Name of the item, on one line. */
  Title: typeof Title
  /** Detail under the title. */
  Description: typeof Description
  /** Controls or a badge at the end. */
  Actions: typeof Actions
  /** The current value of a setting, quieter than its name. */
  Value: typeof Value
  /** The icon at the end that tells what pressing the row does. */
  Indicator: typeof Indicator
}

/** A row with media, a title, a description, and actions, for lists of people, files, or settings. */
export const Item: ItemComponent = Object.assign(Root, {
  Group,
  Media,
  Content,
  Title,
  Description,
  Actions,
  Value,
  Indicator,
})
