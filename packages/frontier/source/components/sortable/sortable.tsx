import { type MotionStyle, Reorder, useDragControls, useReducedMotion } from 'motion/react'
import {
  createContext,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { GripVertical } from '../../icons/index.js'
import { assertDefined } from '../../internal/helpers/assert-defined.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { isRightToLeft } from '../../internal/helpers/is-right-to-left.js'
import { omitUndefined } from '../../internal/helpers/omit-undefined.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { springLayout } from '../../styles/motion.js'

import { messages } from './messages.js'

import '../../internal/styles/visually-hidden.css'
import './sortable.css'

/** Axis along which the items are ordered. */
export type SortableOrientation = 'horizontal' | 'vertical'

type NativeListProps = Omit<
  HTMLAttributes<HTMLUListElement>,
  | 'children'
  | 'onAnimationStart'
  | 'onChange'
  | 'onDrag'
  | 'onDragEnd'
  | 'onDragStart'
  | 'onAnimationEnd'
  | 'style'
>

/** Props for a list that people put in order. */
export type SortableProps<TValue> = NativeListProps & {
  /** One `Sortable.Item` for each value, in the same order. */
  children: ReactNode
  /** Called with the new order every time an item moves. */
  onValueChange: (value: TValue[]) => void
  /** The items, in their order. Each one must be different from the others. */
  value: readonly TValue[]
  /**
   * Keeps the order as it is.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Axis of the list. Defaults to `vertical`.
   * @default `'vertical'`
   */
  orientation?: SortableOrientation | undefined
  /** Styles of the list. */
  style?: MotionStyle | undefined
}

/** Props for one item of a {@link Sortable} list. */
export interface SortableItemProps<TValue> {
  /** Name of the item, for the name of its handle and for screen readers. */
  label: string
  /** The value in the list that this item stands for. */
  value: TValue
  /**
   * What the item shows beside its handle.
   * @default `label`
   */
  children?: ReactNode | undefined
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

interface SortableState {
  disabled: boolean
  grabbed: unknown
  orientation: SortableOrientation
  drop: () => void
  grab: (value: unknown, label: string) => void
  keyDown: (key: string, value: unknown, label: string) => boolean
  moving: { current: boolean }
}

const SortableContext = createContext<SortableState | null>(null)

const nothing = Symbol('nothing')

function SortableRoot<TValue>({
  children,
  className,
  disabled = false,
  onValueChange,
  orientation = 'vertical',
  value,
  ...props
}: SortableProps<TValue>): ReactElement {
  const text = useMessages(messages)

  const [grabbed, setGrabbed] = useState<unknown>(nothing)
  const [announcement, setAnnouncement] = useState('')
  const before = useRef<readonly TValue[]>(value)
  const moving = useRef(false)

  function place(order: readonly TValue[], item: unknown): string {
    return text.place(order.indexOf(item as TValue) + 1, order.length)
  }

  function move(next: TValue[]): void {
    moving.current = true
    onValueChange(next)
  }

  // shortcut: the announcements are English only, add a prop for them when someone translates.
  const context: SortableState = {
    disabled,
    grabbed: disabled ? nothing : grabbed,
    orientation,
    moving,
    grab(item, label) {
      before.current = value
      setGrabbed(item)
      setAnnouncement(text.pickedUp(label, place(value, item)))
    },
    drop() {
      if (grabbed !== nothing) {
        setGrabbed(nothing)
        setAnnouncement(text.dropped)
      }
    },
    keyDown(key, item, label) {
      if (disabled || grabbed !== item) {
        return false
      }

      if (key === 'Escape') {
        setGrabbed(nothing)
        setAnnouncement(text.cancelled(label, place(before.current, item)))
        move([...before.current])

        return true
      }

      const horizontal = orientation === 'horizontal'
      const from = value.indexOf(item as TValue)
      const rtl = isRightToLeft(document.activeElement ?? document.documentElement)
      let [previousKey, nextKey] = ['ArrowUp', 'ArrowDown']
      if (horizontal) {
        ;[previousKey, nextKey] = rtl ? ['ArrowRight', 'ArrowLeft'] : ['ArrowLeft', 'ArrowRight']
      }

      const targets: { [key: string]: number } = {
        [previousKey]: from - 1,
        [nextKey]: from + 1,
        Home: 0,
        End: value.length - 1,
      }
      const target = targets[key]

      if (target === undefined) {
        return false
      }

      if (target !== from && target >= 0 && target < value.length) {
        const next = value.filter((current) => current !== item)
        next.splice(target, 0, item as TValue)
        setAnnouncement(text.moved(label, place(next, item)))
        move(next)
      }

      return true
    },
  }

  return (
    <SortableContext.Provider value={context}>
      <Reorder.Group
        {...omitUndefined(props)}
        axis={orientation === 'horizontal' ? 'x' : 'y'}
        className={classNames('frontier-sortable', `frontier-sortable--${orientation}`, className)}
        data-disabled={disabled || undefined}
        values={[...value]}
        onReorder={onValueChange}
      >
        {children}
      </Reorder.Group>
      <span aria-live="assertive" className="frontier-visually-hidden" role="status">
        {announcement}
      </span>
    </SortableContext.Provider>
  )
}

function SortableItem<TValue>({
  children,
  className,
  label,
  value,
}: SortableItemProps<TValue>): ReactElement {
  const context = assertDefined(
    useContext(SortableContext),
    'Sortable.Item must be used within Sortable',
  )
  const text = useMessages(messages)
  const controls = useDragControls()
  const reduceMotion = useReducedMotion()
  const handleRef = useRef<HTMLButtonElement>(null)
  const [dragging, setDragging] = useState(false)
  const pressed = useRef(false)
  const grabbed = context.grabbed === value

  // Moving an element can take the focus from it, so the handle of the moved item takes it back.
  useLayoutEffect(() => {
    if (grabbed && context.moving.current) {
      handleRef.current?.focus()
      context.moving.current = false
    }
  })

  return (
    <Reorder.Item
      className={classNames('frontier-sortable__item', className)}
      data-dragging={dragging || grabbed || undefined}
      dragControls={controls}
      dragListener={false}
      // The handle is what takes the focus, not the item.
      tabIndex={-1}
      transition={reduceMotion ? { duration: 0 } : springLayout}
      value={value}
      onDragEnd={() => {
        setDragging(false)
      }}
      onDragStart={() => {
        setDragging(true)
      }}
    >
      <button
        ref={handleRef}
        aria-label={text.reorder(label)}
        aria-pressed={grabbed}
        className="frontier-sortable__handle"
        disabled={context.disabled}
        type="button"
        onBlur={() => {
          if (grabbed && !context.moving.current) {
            context.drop()
          }
        }}
        onClick={() => {
          // Only the keyboard and assistive technology pick up here: a pointer drags instead.
          if (pressed.current) {
            pressed.current = false
          } else if (grabbed) {
            context.drop()
          } else {
            context.grab(value, label)
          }
        }}
        onKeyDown={(event) => {
          pressed.current = false

          if (context.keyDown(event.key, value, label)) {
            event.preventDefault()
            event.stopPropagation()
          }
        }}
        onPointerDown={(event) => {
          pressed.current = true

          if (!context.disabled && event.button === 0) {
            context.drop()
            controls.start(event)
          }
        }}
      >
        <GripVertical aria-hidden="true" />
      </button>
      <div className="frontier-sortable__content">{children ?? label}</div>
    </Reorder.Item>
  )
}

type SortableRootComponent = typeof SortableRoot

/** The list and its item. */
export interface SortableComponent extends SortableRootComponent {
  Item: typeof SortableItem
}

/**
 * A list that people put in order. Each item has a handle: they drag it, or press Space on it, move
 * the item with the arrow keys, and press Space again. Escape puts it back. It is built on the
 * `Reorder` components of Motion.
 */
export const Sortable: SortableComponent = Object.assign(SortableRoot, { Item: SortableItem })
