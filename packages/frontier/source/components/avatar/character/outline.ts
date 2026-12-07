// Any two bodies can turn into each other: each is measured as how far its edge is from the center
// of the canvas, all the way round, and those distances are what is blended.

const center = 50
const rays = 96
const steps = 12

type Point = readonly [number, number]

/** The straight pieces that follow a path made of the M, L, Q, C, h, v and Z the shapes use. */
function segments(path: string): [Point, Point][] {
  const found: [Point, Point][] = []
  let start: Point = [0, 0]
  let at: Point = [0, 0]

  const line = (to: Point): void => {
    found.push([at, to])
    at = to
  }

  for (const [, command, rest = ''] of path.matchAll(/([MLQCZhv])([^MLQCZhv]*)/g)) {
    const numbers = (rest.match(/-?[\d.]+/g) ?? []).map(Number)
    const points: Point[] = []

    for (let index = 0; index + 1 < numbers.length; index += 2) {
      points.push([numbers[index] ?? 0, numbers[index + 1] ?? 0])
    }

    if (command === 'M') {
      start = at = points[0] ?? at
    } else if (command === 'h') {
      line([at[0] + (numbers[0] ?? 0), at[1]])
    } else if (command === 'v') {
      line([at[0], at[1] + (numbers[0] ?? 0)])
    } else if (command === 'L') {
      line(points[0] ?? at)
    } else if (command === 'Z') {
      line(start)
    } else {
      const control = [at, ...points]

      // De Casteljau: it serves the quadratic and the cubic alike.
      for (let step = 1; step <= steps; step += 1) {
        const t = step / steps
        let level = control

        while (level.length > 1) {
          level = level.slice(1).map((next, index): Point => {
            const [x, y] = level[index] ?? next

            return [x + (next[0] - x) * t, y + (next[1] - y) * t]
          })
        }

        line(level[0] ?? at)
      }
    }
  }

  return found
}

/** The distance from the center to the outermost edge of the paths, along each ray. */
export function outline(paths: readonly string[]): number[] {
  const edges = paths.flatMap(segments)

  return Array.from({ length: rays }, (_, index) => {
    const angle = (2 * Math.PI * index) / rays
    const dx = Math.cos(angle)
    const dy = Math.sin(angle)
    let reach = 0

    for (const [[x0, y0], [x1, y1]] of edges) {
      const ex = x1 - x0
      const ey = y1 - y0
      const cross = dx * ey - dy * ex

      if (cross === 0) {
        continue
      }

      const distance = ((x0 - center) * ey - (y0 - center) * ex) / cross
      const along = ((x0 - center) * dy - (y0 - center) * dx) / cross

      if (distance > reach && along >= 0 && along <= 1) {
        reach = distance
      }
    }

    return reach
  })
}

/** The path of an outline part of the way from one to another. */
export function between(from: readonly number[], to: readonly number[], progress: number): string {
  const points = to.map((end, index) => {
    const begin = from[index] ?? end
    const radius = begin + (end - begin) * progress
    const angle = (2 * Math.PI * index) / to.length

    return `${(center + radius * Math.cos(angle)).toFixed(2)} ${(center + radius * Math.sin(angle)).toFixed(2)}`
  })

  return `M${points.join('L')}Z`
}
