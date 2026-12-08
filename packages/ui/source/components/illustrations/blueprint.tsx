import {
  createContext,
  type CSSProperties,
  forwardRef,
  type ReactElement,
  useContext,
  useId,
} from 'react'

import { classNames } from '../internal/helpers/class-names.js'

import { useTween } from './motion.js'
import type {
  BlueprintCrossProps,
  BlueprintDimensionProps,
  BlueprintLabelProps,
  BlueprintLayerProps,
  BlueprintLineProps,
  BlueprintPathProps,
  BlueprintProps,
  BlueprintSectorProps,
  BlueprintShapeProps,
} from './types.js'

import './illustrations.css'

/** Pixels of one unit at the drawing's natural size. */
export const unit = 40
/** Room around the drawing for dimensions and the title, in units. */
const margin = 1.5

const sheetContext = createContext({ width: 0, height: 0, hatch: '' })

/** Writes numbers into the data of a path. */
function path(strings: TemplateStringsArray, ...values: (number | string)[]): string {
  return String.raw({ raw: strings }, ...values)
}

function Shape({
  x,
  y,
  width,
  height,
  radius = 0,
  ink = 'solid',
  hatched = false,
  points = false,
  guides = false,
}: BlueprintShapeProps): ReactElement {
  const sheet = useContext(sheetContext)
  const [left = 0, top = 0, w = 0, h = 0, r = 0] = useTween([x, y, width, height, radius]).map(
    (value) => value * unit,
  )
  const right = left + w
  const bottom = top + h
  const reach = 0.75 * unit
  const marks = r
    ? [
        [left + r, top],
        [right - r, top],
        [right, top + r],
        [right, bottom - r],
        [right - r, bottom],
        [left + r, bottom],
        [left, bottom - r],
        [left, top + r],
      ]
    : [
        [left, top],
        [right, top],
        [right, bottom],
        [left, bottom],
      ]

  return (
    <g className={`m4x-blueprint__shape m4x-blueprint--${ink}`}>
      {guides && (
        <path
          className="m4x-blueprint__guide"
          d={[top, bottom]
            .map((at) => path`M${-reach} ${at}H${sheet.width * unit + reach}`)
            .concat(
              [left, right].map((at) => path`M${at} ${-reach}V${sheet.height * unit + reach}`),
            )
            .join('')}
        />
      )}
      <rect
        x={left}
        y={top}
        width={w}
        height={h}
        rx={r}
        fill={hatched ? `url(#${sheet.hatch})` : 'none'}
      />
      {points &&
        marks.map(([cx, cy], index) => (
          <circle key={index} className="m4x-blueprint__point" cx={cx} cy={cy} r={2.5} />
        ))}
    </g>
  )
}

function Dimension({ from, to, label, ink = 'solid' }: BlueprintDimensionProps): ReactElement {
  const [x1 = 0, y1 = 0, x2 = 0, y2 = 0] = useTween([...from, ...to])
  const length = Math.round(Math.hypot(x2 - x1, y2 - y1) * 10) / 10
  const text = label ?? `${String(length)}u`
  const middle = [((x1 + x2) / 2) * unit, ((y1 + y2) / 2) * unit] as const
  // The line stops short of its number, along its own direction, so it reads on any surface.
  const span = Math.hypot(x2 - x1, y2 - y1) * unit || 1
  const [dx, dy] = [((x2 - x1) * unit) / span, ((y2 - y1) * unit) / span]
  const gap = Math.min(Math.abs(dx) * (text.length * 4 + 6) + Math.abs(dy) * 11, span / 2)
  // The slashes that end a dimension on a drawing.
  const tick = (x: number, y: number): string => path`M${x * unit - 4} ${y * unit + 4}l8 -8`
  const before = path`M${x1 * unit} ${y1 * unit}L${middle[0] - dx * gap} ${middle[1] - dy * gap}`
  const after = path`M${middle[0] + dx * gap} ${middle[1] + dy * gap}L${x2 * unit} ${y2 * unit}`

  return (
    <g className={`m4x-blueprint__dimension m4x-blueprint--${ink}`}>
      <path d={`${before}${after}${tick(x1, y1)}${tick(x2, y2)}`} />
      <text x={middle[0]} y={middle[1]}>
        {text}
      </text>
    </g>
  )
}

function Line({ from, to, ink = 'solid' }: BlueprintLineProps): ReactElement {
  const [x1 = 0, y1 = 0, x2 = 0, y2 = 0] = useTween([...from, ...to]).map((value) => value * unit)

  return (
    <line className={`m4x-blueprint__line m4x-blueprint--${ink}`} x1={x1} y1={y1} x2={x2} y2={y2} />
  )
}

function Path({
  points,
  closed = false,
  hatched = false,
  ink = 'solid',
}: BlueprintPathProps): ReactElement {
  const { hatch } = useContext(sheetContext)
  const values = useTween(points.flat())
  const through = points
    .map(
      (_, index) => path`${(values[index * 2] ?? 0) * unit} ${(values[index * 2 + 1] ?? 0) * unit}`,
    )
    .join('L')

  return (
    <path
      className={`m4x-blueprint__line m4x-blueprint--${ink}`}
      d={`M${through}${closed ? 'Z' : ''}`}
      fill={hatched ? `url(#${hatch})` : 'none'}
    />
  )
}

function Sector({ x, y, radius, from, to }: BlueprintSectorProps): ReactElement {
  const { hatch } = useContext(sheetContext)
  const [cx = 0, cy = 0, r = 0, start = 0, end = 0] = useTween([x, y, radius, from, to])
  const point = (degrees: number): string => {
    const radians = ((degrees - 90) * Math.PI) / 180

    return path`${(cx + r * Math.cos(radians)) * unit} ${(cy + r * Math.sin(radians)) * unit}`
  }

  const large = Math.abs(end - start) > 180 ? 1 : 0

  return (
    <path
      className="m4x-blueprint__sector"
      d={path`M${cx * unit} ${cy * unit}L${point(start)}A${r * unit} ${r * unit} 0 ${large} 1 ${point(end)}Z`}
      fill={`url(#${hatch})`}
    />
  )
}

function Layer({
  shown = true,
  delay = 0,
  rotate = 0,
  about = [0, 0],
  children,
}: BlueprintLayerProps): ReactElement {
  const [angle = 0, x = 0, y = 0] = useTween([rotate, ...about])

  return (
    <g
      className="m4x-blueprint__layer"
      data-shown={shown || undefined}
      style={{ '--_delay': `${String(shown ? delay : 0)}ms` } as CSSProperties}
      transform={angle ? path`rotate(${angle} ${x * unit} ${y * unit})` : undefined}
    >
      {children}
    </g>
  )
}

function Cross({ at }: BlueprintCrossProps): ReactElement {
  const [x = 0, y = 0] = useTween(at).map((value) => value * unit)

  return <path className="m4x-blueprint__cross" d={path`M${x - 6} ${y}h12M${x} ${y - 6}v12`} />
}

function Label({ at, children, size = 'small' }: BlueprintLabelProps): ReactElement {
  const [x = 0, y = 0] = useTween(at).map((value) => value * unit)

  return (
    <text className={`m4x-blueprint__label m4x-blueprint__label--${size}`} x={x} y={y}>
      {children}
    </text>
  )
}

const BlueprintRoot = forwardRef<SVGSVGElement, BlueprintProps>(function Blueprint(
  { width, height, title, grid = true, className, style, children, ...props },
  ref,
) {
  const id = useId()
  const hatch = `${id}-hatch`
  const lines = `${id}-grid`
  const room = margin * unit
  const across = width * unit + room * 2
  const down = height * unit + room * 2
  const labelled = Boolean(props['aria-label'] ?? props['aria-labelledby'])

  return (
    <sheetContext.Provider value={{ width, height, hatch }}>
      <svg
        {...props}
        ref={ref}
        className={classNames('m4x-blueprint', className)}
        style={{ width: across, ...style }}
        viewBox={path`${-room} ${-room} ${across} ${down}`}
        role={labelled ? 'img' : undefined}
        aria-hidden={labelled ? undefined : true}
      >
        <defs>
          <pattern
            id={hatch}
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <path className="m4x-blueprint__hatch" d="M0 0V7" />
          </pattern>
          <pattern id={lines} width={unit} height={unit} patternUnits="userSpaceOnUse">
            <path className="m4x-blueprint__grid" d={path`M${unit} 0H0V${unit}`} />
          </pattern>
        </defs>
        {grid && (
          <rect
            x={-unit}
            y={-unit}
            width={(width + 2) * unit + 1}
            height={(height + 2) * unit + 1}
            fill={`url(#${lines})`}
          />
        )}
        {children}
        {title && (
          <text className="m4x-blueprint__title" x={width * unit + room / 2} y={down - room * 1.4}>
            {title}
          </text>
        )}
      </svg>
    </sheetContext.Provider>
  )
})

/**
 * A technical drawing measured in units. Its parts ease to whatever they are given, so changing
 * their props redraws the shape and recounts its dimensions.
 */
export const Blueprint = Object.assign(BlueprintRoot, {
  /** A rectangle, pill, or circle. */
  Shape,
  /** A measured length between two places. */
  Dimension,
  /** A straight line. */
  Line,
  /** Straight lines through several places. */
  Path,
  /** A section-lined slice of a circle. */
  Sector,
  /** The mark of a center. */
  Cross,
  /** A note. */
  Label,
  /** Parts that appear and leave together. */
  Layer,
})
