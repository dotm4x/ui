'use client'

import {
  type ButtonHTMLAttributes,
  Children,
  cloneElement,
  createContext,
  type CSSProperties,
  type FocusEvent,
  forwardRef,
  type ForwardRefExoticComponent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactElement,
  type Ref,
  type RefAttributes,
  useContext,
  useId,
  useState,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { AnimatedHighlight } from '../../internal/primitives/animated-highlight/animated-highlight.js'

import type { TChoiceGridItemProps, TChoiceGridPartProps, TChoiceGridProps } from './types.js'

import './choice-grid.css'

interface TChoiceGridContext {
  value: string | undefined
  highlighted: string | undefined
  choose: (value: string) => void
  highlight: (value: string) => void
}

const choiceGridContext = createContext<TChoiceGridContext | null>(null)

/** Where an arrow, Home, or End leads from one item, on a grid of that many columns. */
function target(key: string, index: number, count: number, columns: number): number | undefined {
  const moves: { [key: string]: number } = {
    ArrowLeft: index - 1,
    ArrowRight: index + 1,
    ArrowUp: index - columns,
    ArrowDown: index + columns,
    Home: 0,
    End: count - 1,
  }

  return moves[key]
}

const ChoiceGridRoot = forwardRef<HTMLDivElement, TChoiceGridProps>(function ChoiceGrid(
  {
    value: controlled,
    defaultValue,
    onValueChange,
    minItemWidth = '11rem',
    className,
    style,
    children,
    onKeyDown,
    onPointerLeave,
    onBlur,
    ...props
  },
  ref,
) {
  const [own, setOwn] = useState(defaultValue)
  const [highlighted, setHighlighted] = useState<string>()
  const value = controlled ?? own

  const keys = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    const items = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[data-choice]')]
    const index = items.indexOf(event.target as HTMLButtonElement)

    if (index === -1) {
      return
    }

    // The first row tells how many columns the width made.
    const columns = items.filter((item) => item.offsetTop === items[0]?.offsetTop).length
    const next = target(event.key, index, items.length, columns)

    if (next !== undefined) {
      event.preventDefault()
      items[next]?.focus()
    }
  }

  return (
    <choiceGridContext.Provider
      value={{
        value,
        highlighted,
        highlight: setHighlighted,
        choose: (next) => {
          setOwn(next)
          onValueChange?.(next)
        },
      }}
    >
      <div
        role="group"
        {...props}
        ref={ref}
        className={classNames('frontier-choice-grid', className)}
        style={{ '--_choice-min': minItemWidth, ...style } as CSSProperties}
        onBlur={(event) => {
          onBlur?.(event)

          if (!event.currentTarget.contains(event.relatedTarget)) {
            setHighlighted(undefined)
          }
        }}
        onKeyDown={keys}
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          setHighlighted(undefined)
        }}
      >
        {/* Own cards only: a card may hold another grid in its picture. */}
        <AnimatedHighlight followTargetShape selector=":scope > [data-highlighted]" />
        {/* The border of the chosen card travels to the next one chosen. */}
        <AnimatedHighlight
          followTargetShape
          attributes={['aria-pressed']}
          className="frontier-choice-grid__ring"
          selector=":scope > [data-choice][aria-pressed='true']"
        />
        {children}
      </div>
    </choiceGridContext.Provider>
  )
})

const Item = forwardRef<HTMLButtonElement, TChoiceGridItemProps>(function ChoiceGridItem(
  { value = '', href, asChild, className, children, onClick, onFocus, onPointerEnter, ...props },
  ref,
) {
  const grid = useContext(choiceGridContext)
  const id = useId()

  if (!grid) {
    throw new Error('ChoiceGrid.Item must be inside ChoiceGrid')
  }

  if (asChild) {
    // The card is the child itself, so that a router's link keeps its own way of going there.
    const child = Children.only(children) as ReactElement<
      ButtonHTMLAttributes<HTMLButtonElement> & { ref?: Ref<HTMLButtonElement> }
    >

    return cloneElement(child, {
      ...props,
      ...child.props,
      ref: ref ?? child.props.ref,
      className: classNames('frontier-choice-grid__item', className, child.props.className),
      'data-choice': '',
      'data-highlighted': grid.highlighted === id ? '' : undefined,
      onClick: (event: MouseEvent<HTMLButtonElement>) => {
        child.props.onClick?.(event)
        onClick?.(event)
      },
      onFocus: (event: FocusEvent<HTMLButtonElement>) => {
        child.props.onFocus?.(event)
        onFocus?.(event)
        grid.highlight(id)
      },
      onPointerEnter: (event: PointerEvent<HTMLButtonElement>) => {
        child.props.onPointerEnter?.(event)
        onPointerEnter?.(event)
        grid.highlight(id)
      },
    } as Partial<ButtonHTMLAttributes<HTMLButtonElement>>)
  }

  if (href !== undefined) {
    // The link lies over the card instead of around it: a picture may hold links of its own.
    return (
      <div
        className={classNames('frontier-choice-grid__item', className)}
        data-highlighted={grid.highlighted === id ? '' : undefined}
        onFocus={() => {
          grid.highlight(id)
        }}
        onPointerEnter={() => {
          grid.highlight(id)
        }}
      >
        {children}
        <a aria-label={props['aria-label']} className="frontier-choice-grid__link" href={href} />
      </div>
    )
  }

  const chosen = grid.value === value

  return (
    <button
      type="button"
      {...props}
      ref={ref}
      aria-pressed={chosen}
      className={classNames('frontier-choice-grid__item', className)}
      data-choice=""
      data-highlighted={grid.highlighted === value ? '' : undefined}
      // One stop for Tab once something is chosen; the arrows reach the rest.
      tabIndex={grid.value === undefined || chosen ? 0 : -1}
      onClick={(event) => {
        onClick?.(event)

        if (!event.defaultPrevented) {
          grid.choose(value)
        }
      }}
      onFocus={(event) => {
        onFocus?.(event)
        grid.highlight(value)
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        grid.highlight(value)
      }}
    >
      {children}
    </button>
  )
})

// Spans, because a button only holds phrasing content.
const part = (name: string, displayName: string) => {
  const Part = forwardRef<HTMLSpanElement, TChoiceGridPartProps>(function Part(
    { className, ...props },
    ref,
  ) {
    return (
      <span
        {...props}
        ref={ref}
        className={classNames(`frontier-choice-grid__${name}`, className)}
      />
    )
  })
  Part.displayName = displayName

  return Part
}

export interface TChoiceGridComponent extends ForwardRefExoticComponent<
  TChoiceGridProps & RefAttributes<HTMLDivElement>
> {
  /** One option: a button that holds its picture and its words, or a link when it has `href`. */
  Item: typeof Item
  /** The picture of an option. */
  Media: ReturnType<typeof part>
  /** The name of an option. */
  Title: ReturnType<typeof part>
  /** A line under the name. */
  Description: ReturnType<typeof part>
}

/** Cards to choose one of, by looking: a highlight glides to the one under the pointer or focus. */
export const ChoiceGrid: TChoiceGridComponent = Object.assign(ChoiceGridRoot, {
  Item,
  Media: part('media', 'ChoiceGrid.Media'),
  Title: part('title', 'ChoiceGrid.Title'),
  Description: part('description', 'ChoiceGrid.Description'),
})
