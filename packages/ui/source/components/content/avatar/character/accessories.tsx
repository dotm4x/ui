import type { ReactElement } from 'react'

/** Where an accessory holds on, so that it never has to know the shape under it. */
export interface Anchors {
  /** The middle of the top of the head, and how wide the head is. */
  top: { x: number; y: number; width: number }
  /** The middle between the eyes, the distance from it to each, and the size of one. */
  eyes: { x: number; y: number; gap: number; size: number }
  /** The two sides of the head. */
  sides: { left: number; right: number; y: number }
}

/** A component that draws on a character. Its `slot` keeps two of one place from showing. */
export interface Accessory {
  (props: {
    /**
     * Where it holds on to the character.
     */
    anchors: Anchors
  }): ReactElement
  /** Where it is worn. Of two in one place, the last shows. */
  slot?: 'head' | 'face' | 'ears'
}

/** @experimental */
export const Beanie: Accessory = ({ anchors: { top, eyes } }) => {
  // A knitted hat pulled down over the head, with a fold and a pompom. Never over the eyes.
  const r = Math.max(top.width * 0.34, 15)
  const base = Math.min(top.y + r * 0.46, eyes.y - eyes.size * 2.4)
  const height = r * 0.98
  const fold = height * 0.32
  const at = (dx: number, dy: number): string =>
    `${String(top.x + r * dx)} ${String(base + height * dy)}`

  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path
        d={`M${at(-0.96, -0.2)}C${at(-0.98, -0.86)} ${at(-0.5, -1.12)} ${at(0, -1.12)}C${at(0.5, -1.12)} ${at(0.98, -0.86)} ${at(0.96, -0.2)}Z`}
        fill="#d9534a"
      />
      <circle cx={top.x} cy={base - height * 1.14} r={r * 0.22} fill="#f6efe6" />
      {/* The folded edge and its ribs. */}
      <rect
        x={top.x - r * 1.04}
        y={base - fold}
        width={r * 2.08}
        height={fold}
        rx={fold / 2}
        fill="#b83d36"
      />
      <path
        d={[-0.7, -0.35, 0, 0.35, 0.7]
          .map(
            (dx) =>
              `M${String(top.x + r * dx)} ${String(base - fold * 0.78)}v${String(fold * 0.56)}`,
          )
          .join('')}
        stroke="#d9534a"
        strokeWidth={1.1}
      />
    </g>
  )
}

Beanie.slot = 'head'

/** @experimental */
export const Crown: Accessory = ({ anchors: { top } }) => {
  const half = top.width * 0.22
  const base = top.y + 4

  return (
    <path
      d={`M${String(top.x - half)} ${String(base)}v-12l${String(half / 2)} 6 ${String(half / 2)}-9 ${String(half / 2)} 9 ${String(half / 2)}-6v12Z`}
      fill="#f4c026"
      stroke="#a97c06"
      strokeWidth={1.2}
      strokeLinejoin="round"
    />
  )
}

Crown.slot = 'head'

/** @experimental */
export const Sprout: Accessory = ({ anchors: { top } }) => (
  <g transform={`translate(${String(top.x)} ${String(top.y + 2)})`}>
    <path d="M0 2v-9" stroke="#3d7a2a" strokeWidth={2.2} strokeLinecap="round" />
    <path d="M0-6c-9 1-11-6-11-6s9-3 11 6ZM0-6c9 1 11-6 11-6s-9-3-11 6Z" fill="#6cbb3c" />
  </g>
)
Sprout.slot = 'head'

/** @experimental */
export const Glasses: Accessory = ({ anchors: { eyes } }) => {
  // Wide lenses that frame each eye with room to spare.
  const height = Math.max(eyes.size * 4.4, 15)
  const gap = Math.max(eyes.gap, height * 0.62 + 1.5)
  const width = Math.min(height * 1.2, gap * 2 - 3)
  const top = eyes.y - height * 0.46
  const inner = gap - width / 2

  return (
    <g stroke="#1d1d22" strokeWidth={2.4} strokeLinecap="round">
      {[-1, 1].map((side) => (
        <g key={side}>
          <rect
            x={eyes.x + side * gap - width / 2}
            y={top}
            width={width}
            height={height}
            rx={height * 0.34}
            fill="none"
          />
          {/* The arm that goes back to the ear. */}
          <path
            d={`M${String(eyes.x + side * (gap + width / 2))} ${String(top + height * 0.3)}l${String(side * 4)} -1.5`}
          />
        </g>
      ))}
      <path
        d={`M${String(eyes.x - inner)} ${String(top + height * 0.36)}q${String(inner)} -3 ${String(inner * 2)} 0`}
        fill="none"
      />
    </g>
  )
}

Glasses.slot = 'face'

/** @experimental */
export const Headphones: Accessory = ({ anchors: { sides, top } }) => (
  <g>
    <path
      d={`M${String(sides.left + 1)} ${String(sides.y)}C${String(sides.left)} ${String(top.y - 8)} ${String(sides.right)} ${String(top.y - 8)} ${String(sides.right - 1)} ${String(sides.y)}`}
      fill="none"
      stroke="#26262d"
      strokeWidth={3}
    />
    <rect x={sides.left - 4} y={sides.y - 8} width={9} height={17} rx={4.5} fill="#26262d" />
    <rect x={sides.right - 5} y={sides.y - 8} width={9} height={17} rx={4.5} fill="#26262d" />
  </g>
)
Headphones.slot = 'ears'

/** @experimental */
export const Bow: Accessory = ({ anchors: { top } }) => (
  <g transform={`translate(${String(top.x + top.width * 0.2)} ${String(top.y + 5)}) rotate(18)`}>
    <path
      d="M0 0-10-6v12ZM0 0l10-6v12Z"
      fill="#e0447a"
      stroke="#e0447a"
      strokeLinejoin="round"
      strokeWidth={2}
    />
    <circle r={3} fill="#a92655" />
  </g>
)
Bow.slot = 'head'

const n = String

/** @experimental */
export const Antennae: Accessory = ({ anchors: { top } }) => (
  <g stroke="#4b4b55" strokeWidth={1.8} strokeLinecap="round">
    {[-1, 1].map((side) => (
      <g key={side}>
        <path
          d={`M${n(top.x + side * 6)} ${n(top.y + 3)}q${n(side)} -9 ${n(side * 7)} -13`}
          fill="none"
        />
        <circle cx={top.x + side * 13} cy={top.y - 11} r={3.2} fill="#7c5cff" stroke="none" />
      </g>
    ))}
  </g>
)
Antennae.slot = 'head'

/** @experimental */
export const Halo: Accessory = ({ anchors: { top } }) => (
  <ellipse
    cx={top.x}
    cy={top.y - 6}
    rx={top.width * 0.24}
    ry={top.width * 0.07}
    fill="none"
    stroke="#f4c026"
    strokeWidth={2.8}
  />
)
Halo.slot = 'head'

/** @experimental */
export const Flower: Accessory = ({ anchors: { top } }) => {
  const x = top.x + top.width * 0.26
  const y = top.y + 6

  return (
    <g fill="#f27ba5">
      {[0, 72, 144, 216, 288].map((turn) => (
        <circle
          key={turn}
          cx={x}
          cy={y - 4.6}
          r={3.8}
          transform={`rotate(${n(turn)} ${n(x)} ${n(y)})`}
        />
      ))}
      <circle cx={x} cy={y} r={2.8} fill="#ffd54a" />
    </g>
  )
}

Flower.slot = 'head'

/** @experimental */
export const Horns: Accessory = ({ anchors: { top } }) => (
  <g fill="#c0392b">
    {[-1, 1].map((side) => {
      const x = top.x + side * top.width * 0.2

      return (
        <path
          key={side}
          d={`M${n(x - side * 5)} ${n(top.y + 7)}C${n(x - side * 3)} ${n(top.y - 1)} ${n(x + side * 2)} ${n(top.y - 6)} ${n(x + side * 7)} ${n(top.y - 8)}C${n(x + side * 5)} ${n(top.y - 2)} ${n(x + side * 6)} ${n(top.y + 3)} ${n(x + side * 5)} ${n(top.y + 8)}Z`}
        />
      )
    })}
  </g>
)
Horns.slot = 'head'

/** @experimental */
export const Sunglasses: Accessory = ({ anchors: { eyes } }) => {
  const height = Math.max(eyes.size * 3.8, 13)
  const gap = Math.max(eyes.gap, height * 0.66 + 1.2)
  const width = Math.min(height * 1.3, gap * 2 - 2.4)
  const y = eyes.y - height * 0.45

  return (
    <g stroke="#101014" strokeWidth={2} strokeLinecap="round">
      {[-1, 1].map((side) => (
        <g key={side}>
          <rect
            x={eyes.x + side * gap - width / 2}
            y={y}
            width={width}
            height={height}
            rx={height * 0.36}
            fill="#1d1d26"
          />
          <path
            d={`M${n(eyes.x + side * (gap - width * 0.22))} ${n(y + height * 0.24)}l-3 4`}
            stroke="#8a8fa8"
            strokeWidth={1.4}
          />
          <path
            d={`M${n(eyes.x + side * (gap + width / 2))} ${n(y + height * 0.3)}l${n(side * 4)} -1.5`}
          />
        </g>
      ))}
      <path
        d={`M${n(eyes.x - gap + width / 2)} ${n(y + height * 0.3)}H${n(eyes.x + gap - width / 2)}`}
      />
    </g>
  )
}

Sunglasses.slot = 'face'

/** @experimental */
export const Mask: Accessory = ({ anchors: { eyes } }) => {
  const height = Math.max(eyes.size * 4.2, 14)
  const half = eyes.gap + height * 0.8
  const hole = (side: number): string => {
    const rx = height * 0.34
    const ry = height * 0.36

    return `M${n(eyes.x + side * eyes.gap - rx)} ${n(eyes.y)}a${n(rx)} ${n(ry)} 0 1 0 ${n(rx * 2)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-rx * 2)} 0Z`
  }

  // A band with two openings, so that the eyes are seen through it.
  return (
    <path
      d={`M${n(eyes.x - half)} ${n(eyes.y - height * 0.4)}Q${n(eyes.x)} ${n(eyes.y - height * 0.62)} ${n(eyes.x + half)} ${n(eyes.y - height * 0.4)}Q${n(eyes.x + half * 0.7)} ${n(eyes.y + height * 0.66)} ${n(eyes.x)} ${n(eyes.y + height * 0.28)}Q${n(eyes.x - half * 0.7)} ${n(eyes.y + height * 0.66)} ${n(eyes.x - half)} ${n(eyes.y - height * 0.4)}Z${hole(-1)}${hole(1)}`}
      fill="#2b2b36"
      fillRule="evenodd"
    />
  )
}

Mask.slot = 'face'

export const characterAccessories: readonly Accessory[] = [
  Beanie,
  Crown,
  Sprout,
  Glasses,
  Headphones,
  Bow,
  Antennae,
  Flower,
  Halo,
  Horns,
  Mask,
  Sunglasses,
]
