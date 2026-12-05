import type { ReactElement } from 'react'

/** Where an accessory holds on, so that it never has to know the shape under it. */
export interface TAnchors {
  /** The middle of the top of the head, and how wide the head is. */
  top: { x: number; y: number; width: number }
  /** The middle between the eyes, the distance from it to each, and the size of one. */
  eyes: { x: number; y: number; gap: number; size: number }
  /** The two sides of the head. */
  sides: { left: number; right: number; y: number }
}

/** A component that draws on a character. Its `slot` keeps two of one place from showing. */
export interface TAccessory {
  (props: {
    /**
     * Where it holds on to the character.
     */
    anchors: TAnchors
  }): ReactElement
  /** Where it is worn. Of two in one place, the last shows. */
  slot?: 'head' | 'face' | 'ears' | 'neck'
}

export const Cap: TAccessory = ({ anchors: { top } }) => {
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

export const Crown: TAccessory = ({ anchors: { top } }) => {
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

export const Sprout: TAccessory = ({ anchors: { top } }) => (
  <g transform={`translate(${String(top.x)} ${String(top.y + 2)})`}>
    <path d="M0 2v-9" stroke="#3d7a2a" strokeWidth={2.2} strokeLinecap="round" />
    <path d="M0-6c-9 1-11-6-11-6s9-3 11 6ZM0-6c9 1 11-6 11-6s-9-3-11 6Z" fill="#6cbb3c" />
  </g>
)
Sprout.slot = 'head'

export const Glasses: TAccessory = ({ anchors: { eyes } }) => {
  const r = Math.max(eyes.size * 1.5, 5.5)
  const gap = Math.max(eyes.gap, r + 1)

  return (
    <g fill="none" stroke="#1d1d22" strokeWidth={1.8}>
      <circle cx={eyes.x - gap} cy={eyes.y} r={r} />
      <circle cx={eyes.x + gap} cy={eyes.y} r={r} />
      <path d={`M${String(eyes.x - gap + r)} ${String(eyes.y)}h${String(2 * (gap - r))}`} />
    </g>
  )
}

Glasses.slot = 'face'

export const Headphones: TAccessory = ({ anchors: { sides, top } }) => (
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

export const Bow: TAccessory = ({ anchors: { top } }) => (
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

export const characterAccessories: readonly TAccessory[] = [
  Cap,
  Crown,
  Sprout,
  Glasses,
  Headphones,
  Bow,
]
