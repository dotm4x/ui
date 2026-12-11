import { useRender } from '@base-ui/react/use-render'
import {
  createContext,
  type ForwardedRef,
  forwardRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  useCallback,
  useContext,
  useId,
  useRef,
} from 'react'

import { ChevronRight, ExternalLink } from '../../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { AnimatedHighlight } from '../../internal/primitives/animated-highlight/animated-highlight.js'
import { useHighlightTarget } from '../../internal/primitives/animated-highlight/use-highlight-target.js'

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

/** Props for `Item.Set`. */
export type ItemSetProps = HTMLAttributes<HTMLDivElement>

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

// Whether a set around the group already moves a highlight over its rows.
const sharedHighlight = createContext(false)

/** The one highlight that travels between the rows that do something, inside the element it is on. */
function useRowHighlight(enabled: boolean, ref: ForwardedRef<HTMLDivElement>) {
  const box = useRef<HTMLDivElement | null>(null)
  const highlight = useHighlightTarget({
    containerRef: box,
    enabled,
    selector: ':is(a, button).m4x-item, .m4x-item--pressable:not(:has(:disabled))',
  })
  const setBox = useCallback(
    (node: HTMLDivElement | null) => {
      box.current = node

      if (typeof ref === 'function') {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    },
    [ref],
  )

  // The arrows move between the rows too, as in a menu; Tab still stops at each one.
  const handleArrows = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement

    if (!enabled || event.defaultPrevented || !target.matches(rowFocus)) {
      return
    }

    const rows = [...event.currentTarget.querySelectorAll<HTMLElement>(rowFocus)]
    const at = rows.indexOf(target)
    const next = {
      ArrowDown: rows[(at + 1) % rows.length],
      ArrowUp: rows.at(at - 1),
      Home: rows[0],
      End: rows.at(-1),
    }[event.key]

    if (next) {
      event.preventDefault()
      next.focus()
    }
  }

  return { highlight, handleArrows, setBox }
}

// What takes the focus of a row: the row itself, or the switch or checkbox of a pressable one.
const rowFocus =
  ':is(a, button).m4x-item, .m4x-item--pressable input:is([type="checkbox"], [type="radio"]):not(:disabled)'

const ItemSet = forwardRef<HTMLDivElement, ItemSetProps>(function ItemSet(
  {
    children,
    className,
    onBlurCapture,
    onFocusCapture,
    onKeyDown,
    onPointerLeave,
    onPointerOver,
    ...props
  },
  ref,
) {
  const { highlight, handleArrows, setBox } = useRowHighlight(true, ref)

  return (
    <sharedHighlight.Provider value>
      <div
        {...props}
        ref={setBox}
        className={classNames('m4x-item-set', className)}
        onBlurCapture={(event) => {
          onBlurCapture?.(event)
          highlight.handleBlurCapture(event)
        }}
        onFocusCapture={(event) => {
          onFocusCapture?.(event)
          highlight.handleFocusCapture(event)
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          handleArrows(event)
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          highlight.handlePointerLeave()
        }}
        onPointerOver={(event) => {
          onPointerOver?.(event)
          highlight.handlePointerOver(event)
        }}
      >
        <AnimatedHighlight followTargetShape />
        {children}
      </div>
    </sharedHighlight.Provider>
  )
})

const Group = forwardRef<HTMLDivElement, ItemGroupProps>(function ItemGroup(
  { children, className, description, title, variant = 'plain', ...props },
  ref,
) {
  const id = useId()
  const boxed = variant === 'boxed'
  const shared = useContext(sharedHighlight)
  // A box on its own moves its own highlight; inside a set, the set moves one for all of them.
  const own = boxed && !shared
  const { highlight, handleArrows, setBox } = useRowHighlight(own, ref)
  const list = (
    <div
      {...props}
      ref={setBox}
      className={classNames('m4x-item-group', boxed && 'm4x-item-group--boxed', className)}
      onBlurCapture={(event) => {
        props.onBlurCapture?.(event)
        highlight.handleBlurCapture(event)
      }}
      onFocusCapture={(event) => {
        props.onFocusCapture?.(event)
        highlight.handleFocusCapture(event)
      }}
      onKeyDown={(event) => {
        props.onKeyDown?.(event)
        handleArrows(event)
      }}
      onPointerLeave={(event) => {
        props.onPointerLeave?.(event)
        highlight.handlePointerLeave()
      }}
      onPointerOver={(event) => {
        props.onPointerOver?.(event)
        highlight.handlePointerOver(event)
      }}
    >
      {own && <AnimatedHighlight followTargetShape />}
      {children}
    </div>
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
  /** Several groups that share one highlight, so it travels from one to the next. */
  Set: typeof ItemSet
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
  Set: ItemSet,
  Value,
  Indicator,
})
