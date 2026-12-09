// The few pieces every sketch is made of, so that they all read as one set.
import { Skeleton } from '@dotm4x/ui'
import type { CSSProperties, ReactElement, ReactNode } from 'react'

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

interface BlockProps {
  w?: number | string | undefined
  h?: number | undefined
  /** The part that matters: what is chosen, typed, or pressed. */
  ink?: boolean | undefined
  r?: 'xs' | 'sm' | 'md' | 'lg' | 'full' | undefined
  className?: string | undefined
  style?: CSSProperties | undefined
}

/** A block or a line. */
export function B({
  w = '100%',
  h = 6,
  ink,
  r = 'full',
  className,
  style,
}: BlockProps): ReactElement {
  return (
    <Skeleton
      animation="none"
      radius={r}
      width={w}
      height={h}
      className={cx('sketch__block', ink && 'sketch__block--ink', className)}
      style={style}
    />
  )
}

/** A circle. */
export function C({
  s = 12,
  ink,
  className,
  style,
}: Omit<BlockProps, 'w' | 'h'> & { s?: number }): ReactElement {
  return <B w={s} h={s} ink={ink} className={cx('sketch__dot', className)} style={style} />
}

interface BoxProps {
  children?: ReactNode
  w?: number | string | undefined
  h?: number | string | undefined
  gap?: number | undefined
  className?: string | undefined
  style?: CSSProperties | undefined
}

const box =
  (base: string) =>
  ({ children, w, h, gap, className, style }: BoxProps): ReactElement => (
    <span className={cx(base, className)} style={{ inlineSize: w, blockSize: h, gap, ...style }}>
      {children}
    </span>
  )

export const Row = box('sketch__row')
export const Col = box('sketch__col')
/** A surface with a border: a card, a popup, a window. */
export const Panel = box('sketch__col sketch__panel')
/** A field one types in. */
export const Field = box('sketch__row sketch__field')

/** A button, filled when it is the one that matters. */
export function Btn({
  w = 48,
  ink = true,
  className,
  style,
}: Pick<BlockProps, 'w' | 'ink' | 'className' | 'style'>): ReactElement {
  return <B w={w} h={18} r="sm" ink={ink} className={className} style={style} />
}

/** Lines of text, one for each width. */
export function Lines({ of, ink }: { of: (number | string)[]; ink?: boolean }): ReactElement {
  return (
    <>
      {of.map((w, index) => (
        <B key={index} w={w} ink={ink} />
      ))}
    </>
  )
}

/** A pointer, for what answers to one. */
export function Cursor({
  className,
  style,
}: {
  className?: string
  style?: CSSProperties
}): ReactElement {
  return (
    <svg className={cx('sketch__cursor', className)} style={style} viewBox="0 0 12 12">
      <path d="M1 1l9 4-4 1.5L4.5 11z" />
    </svg>
  )
}

/** A small mark drawn with a line: a chevron, a cross, a check. */
export function Mark({
  d,
  className,
}: {
  d: 'down' | 'right' | 'left' | 'x' | 'check' | 'plus'
  className?: string
}): ReactElement {
  const paths = {
    down: 'M2 4l4 4 4-4',
    right: 'M4 2l4 4-4 4',
    left: 'M8 2L4 6l4 4',
    x: 'M3 3l6 6M9 3l-6 6',
    check: 'M2 6.5L5 9l5-6',
    plus: 'M6 2v8M2 6h8',
  }

  return (
    <svg className={cx('sketch__mark', className)} viewBox="0 0 12 12">
      <path d={paths[d]} />
    </svg>
  )
}

export const times = (count: number): number[] => Array.from({ length: count }, (_, index) => index)
