// Adapted from blobatar (MIT). See NOTICE.md.

const round = (value: number): number => Math.round(value * 100) / 100

const point = (x: number, y: number): string => `${String(round(x))} ${String(round(y))}`

/** A shape between an ellipse (`n` of 2) and a rounded rectangle. */
export function superellipse(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  n = 4,
  rotation = 0,
): string {
  const k = Math.min(1, (8 * 2 ** (-1 / n) - 4) / 3)
  const turn = (rotation * Math.PI) / 180
  const at = (x: number, y: number): string =>
    point(
      cx + x * rx * Math.cos(turn) - y * ry * Math.sin(turn),
      cy + x * rx * Math.sin(turn) + y * ry * Math.cos(turn),
    )

  return [
    `M${at(1, 0)}`,
    `C${at(1, k)} ${at(k, 1)} ${at(0, 1)}`,
    `C${at(-k, 1)} ${at(-1, k)} ${at(-1, 0)}`,
    `C${at(-1, -k)} ${at(-k, -1)} ${at(0, -1)}`,
    `C${at(k, -1)} ${at(1, -k)} ${at(1, 0)}Z`,
  ].join('')
}

/** A closed curve through points at the given distances around a center. */
export function blob(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  radii: readonly number[],
): string {
  const points = radii.map((radius, index): [number, number] => {
    const angle = (2 * Math.PI * index) / radii.length

    return [cx + rx * radius * Math.cos(angle), cy + ry * radius * Math.sin(angle)]
  })
  const at = (index: number): [number, number] =>
    points[(index + points.length) % points.length] ?? [cx, cy]
  const curves = points.map((_, index) => {
    const [x0, y0] = at(index - 1)
    const [x1, y1] = at(index)
    const [x2, y2] = at(index + 1)
    const [x3, y3] = at(index + 2)

    return `C${point(x1 + (x2 - x0) / 6, y1 + (y2 - y0) / 6)} ${point(
      x2 - (x3 - x1) / 6,
      y2 - (y3 - y1) / 6,
    )} ${point(x2, y2)}`
  })

  return `M${point(...at(0))}${curves.join('')}Z`
}

/** A polygon with rounded corners, its first corner at the top. */
export function polygon(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  sides: number,
  softness: number,
  rotation = 0,
): string {
  const k = Math.min(0.5, softness / 2)
  const start = (rotation * Math.PI) / 180 - Math.PI / 2
  const corner = (index: number): [number, number] => {
    const angle = start + (2 * Math.PI * (index % sides)) / sides

    return [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)]
  }

  const toward = (from: number, to: number): string => {
    const [x0, y0] = corner(from + sides)
    const [x1, y1] = corner(to + sides)

    return point(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k)
  }

  const edges = Array.from(
    { length: sides },
    (_, index) =>
      `Q${point(...corner(index))} ${toward(index, index + 1)}L${toward(index + 1, index)}`,
  )

  return `M${toward(0, -1)}${edges.join('')}Z`
}

export const circle = (cx: number, cy: number, r: number): string => superellipse(cx, cy, r, r, 2)
