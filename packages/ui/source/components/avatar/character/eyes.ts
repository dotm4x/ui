// Eyes are drawn as an M and four curves, so their points can be moved and still turn smoothly into
// one another.

const pairs = /(-?[\d.]+) (-?[\d.]+)/g

/** The middle of a path, and how far it reaches to each side. */
export function spanOf(path: string): { x: number; y: number; width: number; height: number } {
  const points = Array.from(path.matchAll(pairs), ([, x, y]) => [Number(x), Number(y)] as const)
  const across = points.map(([x]) => x)
  const down = points.map(([, y]) => y)
  const [left, right] = [Math.min(...across), Math.max(...across)]
  const [top, bottom] = [Math.min(...down), Math.max(...down)]

  return {
    x: (left + right) / 2,
    y: (top + bottom) / 2,
    width: (right - left) / 2,
    height: (bottom - top) / 2,
  }
}

/** Arches an eye: up like a smile with a positive amount, down with a negative one. */
export function bend(path: string, amount: number): string {
  const { x: middle, width } = spanOf(path)

  return path.replace(pairs, (_, x: string, y: string) => {
    const out = width === 0 ? 0 : (Number(x) - middle) / width

    return `${x} ${(Number(y) + amount * (out * out - 0.5)).toFixed(2)}`
  })
}
