import type { ReactElement } from 'react'

/** Where an accessory holds on, so that it never has to know the shape under it. */
export interface Anchors {
  /** The middle of the top of the head, and how wide the head is. */
  top: { x: number; y: number; width: number }
  /** The middle between the eyes, the distance from it to each, and the size of one. */
  eyes: { x: number; y: number; gap: number; size: number }
  /** The middle of the bottom of the head, and how wide the head is. */
  bottom: { x: number; y: number; width: number }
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
  slot?: 'head' | 'face' | 'ears' | 'neck'
}

export const Cap: Accessory = ({ anchors: { top } }) => {
  const r = top.width * 0.3

  return (
    <g fill="#2f4ea8">
      <path
        d={`M${String(top.x - r)} ${String(top.y + 6)}a${String(r)} ${String(r * 0.85)} 0 0 1 ${String(r * 2)} 0Z`}
      />
      <rect x={top.x} y={top.y + 4} width={r * 1.5} height={3.2} rx={1.6} fill="#22387c" />
    </g>
  )
}

Cap.slot = 'head'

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

export const Sprout: Accessory = ({ anchors: { top } }) => (
  <g transform={`translate(${String(top.x)} ${String(top.y + 2)})`}>
    <path d="M0 2v-9" stroke="#3d7a2a" strokeWidth={2.2} strokeLinecap="round" />
    <path d="M0-6c-9 1-11-6-11-6s9-3 11 6ZM0-6c9 1 11-6 11-6s-9-3-11 6Z" fill="#6cbb3c" />
  </g>
)
Sprout.slot = 'head'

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

export const Tie: Accessory = ({ anchors: { bottom, eyes } }) => {
  const { x } = bottom
  // Under the face, however flat the head is.
  const top = Math.max(bottom.y - bottom.width * 0.34, eyes.y + eyes.size * 1.8)
  const tip = bottom.y + 5
  const half = bottom.width * 0.12
  const at = (dx: number, y: number): string => `${String(x + dx)} ${String(y)}`

  return (
    <g strokeLinejoin="round">
      {/* The collar is what tells it apart from a mouth or a tongue. */}
      <path
        d={`M${at(0, top + 2)}L${at(-half * 1.7, top - 3)}L${at(-half * 0.9, top + 6)}ZM${at(0, top + 2)}L${at(half * 1.7, top - 3)}L${at(half * 0.9, top + 6)}Z`}
        fill="#ffffff"
        stroke="#c9ccd1"
        strokeWidth={0.8}
      />
      <path
        d={`M${at(-half * 0.45, top + 5)}L${at(-half, tip - 6)}L${at(0, tip)}L${at(half, tip - 6)}L${at(half * 0.45, top + 5)}Z`}
        fill="#c0392b"
      />
      <path
        d={`M${at(-half * 0.65, top)}H${String(x + half * 0.65)}L${at(half * 0.4, top + 6)}H${String(x - half * 0.4)}Z`}
        fill="#962d22"
      />
    </g>
  )
}

Tie.slot = 'neck'

export const characterAccessories: readonly Accessory[] = [
  Cap,
  Crown,
  Sprout,
  Glasses,
  Headphones,
  Bow,
  Tie,
]
