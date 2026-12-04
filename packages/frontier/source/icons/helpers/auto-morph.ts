import type { TIconNode } from '../types.js'

/** A point of the 24 by 24 canvas. */
export type TPoint = readonly [number, number]

/** One continuous line, as points evenly spaced along it. */
export type TStroke = readonly TPoint[]

/** How one icon becomes another. */
export type TMorphPlan =
  | { kind: 'turn'; from: readonly TStroke[]; degrees: number }
  | { kind: 'morph'; from: readonly TStroke[]; to: readonly TStroke[] }
  | { kind: 'swap' }

const samples = 48
const center = 12
/** Mean distance a point may travel before a morph reads as a scribble. */
const farthest = 5.5

/** Path data with numbers put in it. */
const d = (strings: TemplateStringsArray, ...values: number[]): string =>
  String.raw({ raw: strings }, ...values)

function toPath([tag, attributes]: TIconNode[number]): string {
  const read = (name: string): number => Number(attributes[name] ?? 0)

  if (tag === 'path') {
    return String(attributes.d)
  }

  if (tag === 'line') {
    return d`M${read('x1')} ${read('y1')}L${read('x2')} ${read('y2')}`
  }

  if (tag === 'polyline' || tag === 'polygon') {
    return `M${String(attributes.points)}${tag === 'polygon' ? 'Z' : ''}`
  }

  if (tag === 'circle' || tag === 'ellipse') {
    const rx = read(tag === 'circle' ? 'r' : 'rx')
    const ry = read(tag === 'circle' ? 'r' : 'ry')
    const arc = d`A${rx} ${ry} 0 1 1`
    const [x, y] = [read('cx'), read('cy')]

    return `M${d`${x} ${y - ry}`}${arc}${d` ${x} ${y + ry}`}${arc}${d` ${x} ${y - ry}`}Z`
  }

  if (tag === 'rect') {
    const [x, y, width, height] = [read('x'), read('y'), read('width'), read('height')]
    const radius = Math.min(read('rx') || read('ry'), width / 2, height / 2)
    const arc = d`a${radius} ${radius} 0 0 1`

    return [
      d`M${x + radius} ${y}h${width - 2 * radius}`,
      arc,
      d` ${radius} ${radius}v${height - 2 * radius}`,
      arc,
      d` ${-radius} ${radius}h${2 * radius - width}`,
      arc,
      d` ${-radius} ${-radius}v${2 * radius - height}`,
      arc,
      d` ${radius} ${-radius}Z`,
    ].join('')
  }

  return ''
}

/**
 * The lines of an icon, measured by the browser. It is `undefined` where paths cannot be measured,
 * as on a server.
 */
export function readStrokes(iconNode: TIconNode): TStroke[] | undefined {
  if (typeof document === 'undefined') {
    return undefined
  }

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')

  if (typeof path.getTotalLength !== 'function') {
    return undefined
  }

  const strokes: TStroke[] = []

  for (const node of iconNode) {
    let before = ''

    for (const part of toPath(node).split(/(?=[Mm])/)) {
      if (!part.trim()) {
        continue
      }

      let line = part
      const relative = /^m\s*(-?[\d.]+(?:e-?\d+)?)[\s,]*(-?(?:\d*\.)?\d+)/.exec(part)

      // A later line that starts relative needs the point the line before it ended on.
      if (relative && before) {
        path.setAttribute('d', before)
        const end = path.getPointAtLength(path.getTotalLength())
        const rest = part.slice(relative[0].length)
        const implicit = /^[\s,]*[-.\d]/.test(rest) ? 'l' : ''

        line = `${d`M${end.x + Number(relative[1])} ${end.y + Number(relative[2])}`}${implicit}${rest}`
      }

      before += line
      path.setAttribute('d', line)
      const length = path.getTotalLength()

      strokes.push(
        Array.from({ length: samples }, (_, index) => {
          const point = path.getPointAtLength((length * index) / (samples - 1))

          return [point.x, point.y] as const
        }),
      )
    }
  }

  return strokes
}

function distance(a: TPoint, b: TPoint): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1])
}

function travel(from: TStroke, to: TStroke): number {
  return from.reduce((sum, point, index) => sum + distance(point, to[index] ?? point), 0) / samples
}

/** `to`, drawn from the end and in the direction that moves the points of `from` the least. */
function align(from: TStroke, to: TStroke): TStroke {
  const reversed = [...to].reverse()
  const options = [to, reversed]
  const [first, last] = [to[0], to.at(-1)]

  // A closed line can start anywhere on it.
  if (first && last && distance(first, last) < 0.1) {
    for (const line of [to, reversed]) {
      for (let start = 1; start < samples; start += 1) {
        options.push([...line.slice(start), ...line.slice(0, start)])
      }
    }
  }

  return options.reduce((best, option) =>
    travel(from, option) < travel(from, best) ? option : best,
  )
}

/**
 * Pairs every line of one icon with one of the other, the closest first, so what two icons share
 * stays still. A line with no partner grows from, or folds into, the closest one.
 */
export function pairStrokes(
  from: readonly TStroke[],
  to: readonly TStroke[],
): { from: TStroke[]; to: TStroke[] } {
  const options = from
    .flatMap((a, i) => to.map((b, j) => ({ i, j, cost: travel(a, align(a, b)) })))
    .sort((a, b) => a.cost - b.cost)
  const usedFrom = new Set<number>()
  const usedTo = new Set<number>()
  const chosen = options.filter(({ i, j }) => {
    if (usedFrom.has(i) || usedTo.has(j)) {
      return false
    }

    usedFrom.add(i)
    usedTo.add(j)

    return true
  })

  for (const option of options) {
    if (!usedFrom.has(option.i) || !usedTo.has(option.j)) {
      usedFrom.add(option.i)
      usedTo.add(option.j)
      chosen.push(option)
    }
  }

  const pairs = chosen.flatMap(({ i, j }) => {
    const a = from[i]
    const b = to[j]

    return a && b ? [[a, align(a, b)] as const] : []
  })

  return { from: pairs.map(([a]) => a), to: pairs.map(([, b]) => b) }
}

export function turn(strokes: readonly TStroke[], degrees: number): TStroke[] {
  const radians = (degrees * Math.PI) / 180
  const [cos, sin] = [Math.cos(radians), Math.sin(radians)]

  return strokes.map((stroke) =>
    stroke.map(([x, y]) => {
      const [dx, dy] = [x - center, y - center]

      return [center + dx * cos - dy * sin, center + dx * sin + dy * cos] as const
    }),
  )
}

/** Whether every point of each drawing lies on the other one. */
function covers(a: readonly TStroke[], b: readonly TStroke[]): boolean {
  const near = (points: TPoint[], others: TPoint[]): boolean =>
    points.every((point) => others.some((other) => distance(point, other) < 0.8))

  return near(a.flat(), b.flat()) && near(b.flat(), a.flat())
}

export function planMorph(
  from: readonly TStroke[] | undefined,
  to: readonly TStroke[] | undefined,
): TMorphPlan {
  if (!from?.length || !to?.length) {
    return { kind: 'swap' }
  }

  const degrees = [90, -90, 180, 45, -45].find((angle) => covers(turn(from, angle), to))

  if (degrees !== undefined && !covers(from, to)) {
    return { kind: 'turn', from, degrees }
  }

  const pairs = pairStrokes(from, to)
  const mean =
    pairs.from.reduce((sum, stroke, index) => sum + travel(stroke, pairs.to[index] ?? stroke), 0) /
    pairs.from.length

  return mean > farthest ? { kind: 'swap' } : { kind: 'morph', ...pairs }
}

/** The drawing part of the way through a plan, as path data. `progress` goes from `0` to `1`. */
export function drawMorph(
  plan: Exclude<TMorphPlan, { kind: 'swap' }>,
  progress: number,
): { strokes: TStroke[]; paths: string[] } {
  const strokes =
    plan.kind === 'turn'
      ? turn(plan.from, plan.degrees * progress)
      : plan.from.map((stroke, line) =>
          stroke.map(([x, y], index) => {
            const [endX, endY] = plan.to[line]?.[index] ?? [x, y]

            return [x + (endX - x) * progress, y + (endY - y) * progress] as const
          }),
        )

  return {
    strokes,
    paths: strokes.map(
      (stroke) => `M${stroke.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}`,
    ),
  }
}
