/** A round body in a box: where its center is and how fast it goes. */
export interface Body {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  /** Whether the pointer has it: gravity and the others do not move it. */
  held: boolean
}

const gravity = 900
const bounce = 0.7

/** Moves the bodies a moment on: they fall, bounce off the walls and push one another apart. */
export function stepBodies(
  bodies: Body[],
  width: number,
  height: number,
  delta: number,
  pull = 1,
): void {
  for (const body of bodies) {
    if (body.held) {
      continue
    }

    body.vy += gravity * pull * delta
    body.x += body.vx * delta
    body.y += body.vy * delta
  }

  bodies.forEach((one, index) => {
    for (const other of bodies.slice(index + 1)) {
      const dx = other.x - one.x
      const dy = other.y - one.y
      const distance = Math.hypot(dx, dy) || 1
      const overlap = one.radius + other.radius - distance

      if (overlap <= 0) {
        continue
      }

      const nx = dx / distance
      const ny = dy / distance
      const share = one.held || other.held ? 1 : 0.5
      const closing = (other.vx - one.vx) * nx + (other.vy - one.vy) * ny
      const push = closing < 0 ? -closing * (one.held || other.held ? 1 + bounce : bounce) : 0

      for (const [body, side] of [
        [one, -1],
        [other, 1],
      ] as const) {
        if (!body.held) {
          body.x += nx * overlap * share * side
          body.y += ny * overlap * share * side
          body.vx += nx * push * share * side
          body.vy += ny * push * share * side
        }
      }
    }
  })

  for (const body of bodies) {
    const x = Math.min(Math.max(body.x, body.radius), Math.max(body.radius, width - body.radius))
    const y = Math.min(Math.max(body.y, body.radius), Math.max(body.radius, height - body.radius))

    if (x !== body.x) {
      body.vx *= -bounce
    }

    if (y !== body.y) {
      body.vy *= -bounce
      // The floor slows what rolls on it.
      body.vx *= 1 - 2 * delta
    }

    body.x = x
    body.y = y
  }
}
