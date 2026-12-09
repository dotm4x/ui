// A small page over a few shapes that stand for the background behind it.
import type { ReactElement, ReactNode } from 'react'

import { B, Btn, C, times } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

const Page = ({ children }: { children: ReactNode }): ReactElement => (
  <span className="sketch__screen">
    {children}
    <span className="sketch__content">
      <B w={74} h={8} ink />
      <B w={52} />
      <Btn w={32} />
    </span>
  </span>
)

const Art = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <svg
    className={`sketch__art ${className}`}
    viewBox="0 0 160 100"
    preserveAspectRatio="xMidYMid slice"
  >
    {children}
  </svg>
)

/** Points spread over the canvas without lining up, the same on the server and in the browser. */
const scatter = (count: number) =>
  times(count).map((i) => ({
    x: Math.round((((i + 1) * 0.618_034) % 1) * 156) + 2,
    y: Math.round((((i + 1) * 0.381_966 * 1.7) % 1) * 94) + 3,
    i,
  }))

const blob = (x: number, y: number, r: number, tone: string, extra = '') => (
  <circle cx={x} cy={y} r={r} className={`sketch__fill--${tone} ${extra}`} />
)

export const backgrounds: Sketches = {
  'aurora-background': () => (
    <Page>
      <Art className="sketch__soft">
        <ellipse cx="45" cy="30" rx="55" ry="22" className="sketch__fill--success sketch-drift" />
        <ellipse
          cx="115"
          cy="60"
          rx="55"
          ry="24"
          className="sketch__fill--info sketch-drift-back"
        />
      </Art>
    </Page>
  ),
  'blobs-background': () => (
    <Page>
      <Art>
        {blob(34, 30, 24, 'info', 'sketch-drift')}
        {blob(126, 72, 28, 'warning', 'sketch-drift-back')}
        {blob(120, 20, 13, 'success', 'sketch-drift')}
      </Art>
    </Page>
  ),
  'bubble-background': () => (
    <Page>
      <Art>
        {scatter(14).map(({ x, y, i }) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={3 + (i % 4) * 2}
            className="sketch__stroke sketch-bubble"
          />
        ))}
      </Art>
    </Page>
  ),
  'characters-background': () => (
    <Page>
      {[
        { left: 12, top: 14 },
        { left: 150, top: 24 },
        { left: 30, top: 104 },
        { left: 140, top: 100 },
      ].map((place, face) => (
        <span
          key={face}
          className="sketch__avatar sketch__avatar--small sketch-float"
          style={place}
        >
          <span className="sketch__eyes">
            <C s={3} ink />
            <C s={3} ink />
          </span>
        </span>
      ))}
    </Page>
  ),
  'confetti-background': () => (
    <Page>
      <Art>
        {scatter(26).map(({ x, y, i }) => (
          <rect
            key={i}
            x={x}
            y={y}
            width="3"
            height="6"
            transform={`rotate(${String(i * 47)} ${String(x)} ${String(y)})`}
            className={`sketch__fill--${['info', 'success', 'warning', 'danger'][i % 4] ?? 'info'} sketch-fall`}
          />
        ))}
      </Art>
    </Page>
  ),
  'constellation-background': () => (
    <Page>
      <Art className="sketch-drift">
        <path
          className="sketch__stroke"
          d="M12 20L40 12L52 38L20 52ZM108 66L138 52L150 84L118 90ZM40 12L108 14L138 52M52 38L24 84"
        />
        {[
          [12, 20],
          [40, 12],
          [52, 38],
          [20, 52],
          [108, 66],
          [138, 52],
          [150, 84],
          [118, 90],
          [108, 14],
          [24, 84],
        ].map(([x, y]) => (
          <circle
            key={`${String(x)}-${String(y)}`}
            cx={x}
            cy={y}
            r="2"
            className="sketch__fill--text"
          />
        ))}
      </Art>
    </Page>
  ),
  'dither-background': () => (
    <Page>
      <Art className="sketch-drift">
        {times(16 * 10).map((i) => {
          const x = (i % 16) * 10 + (Math.floor(i / 16) % 2) * 5
          const y = Math.floor(i / 16) * 10
          const size = Math.max(0, 4.5 - Math.hypot(x - 20, y - 90) / 28)

          return (
            <rect key={i} x={x} y={y} width={size} height={size} className="sketch__fill--text" />
          )
        })}
      </Art>
    </Page>
  ),
  'dots-background': () => (
    <Page>
      <span className="sketch__pattern sketch__dotted sketch-pan" />
    </Page>
  ),
  'fireflies-background': () => (
    <Page>
      <Art>
        {scatter(12).map(({ x, y, i }) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="2.5"
            className={`sketch__fill--warning sketch-firefly sketch-delay-${String(i % 6)}`}
          />
        ))}
      </Art>
    </Page>
  ),
  'glyph-background': () => (
    <Page>
      <Art className="sketch__faint">
        {scatter(30).map(({ x, y, i }) => (
          <text
            key={i}
            x={x}
            y={y}
            className={`sketch__glyph sketch-firefly sketch-delay-${String(i % 6)}`}
          >
            {'+×*·#/'[i % 6]}
          </text>
        ))}
      </Art>
    </Page>
  ),
  'gradient-background': () => (
    <Page>
      <span className="sketch__pattern sketch__wash sketch-gradient" />
    </Page>
  ),
  'hexagon-background': () => (
    <Page>
      <Art className="sketch__faint">
        {times(5).flatMap((row) =>
          times(9).map((column) => (
            <path
              key={`${String(row)}-${String(column)}`}
              d="M10 0l9 5v11l-9 5-9-5V5z"
              transform={`translate(${String(column * 19 - (row % 2) * 9.5)} ${String(row * 17)})`}
              className={`sketch__stroke ${row === 1 && column === 2 ? 'sketch__fill--info sketch-firefly' : ''}`}
            />
          )),
        )}
      </Art>
    </Page>
  ),
  'mesh-background': () => (
    <Page>
      <Art className="sketch__soft">
        {blob(10, 10, 55, 'info', 'sketch-drift')}
        {blob(150, 14, 50, 'danger', 'sketch-drift-back')}
        {blob(80, 105, 55, 'warning', 'sketch-drift')}
      </Art>
    </Page>
  ),
  'metaballs-background': () => (
    <Page>
      <Art>
        {blob(30, 70, 18, 'info', 'sketch-drift')}
        {blob(52, 78, 13, 'info', 'sketch-drift-back')}
        {blob(132, 26, 15, 'info', 'sketch-drift-back')}
        {blob(146, 44, 9, 'info', 'sketch-drift')}
      </Art>
    </Page>
  ),
  'rays-background': () => (
    <Page>
      <Art className="sketch__faint">
        <g className="sketch-sway">
          {[-60, -30, 0, 30, 60].map((angle) => (
            <path
              key={angle}
              d="M80 -10l-9 130h18z"
              transform={`rotate(${String(angle)} 80 -10)`}
              className="sketch__fill--text"
            />
          ))}
        </g>
      </Art>
    </Page>
  ),
  'ripple-background': () => (
    <Page>
      <Art>
        {[18, 36, 56, 78].map((r, ring) => (
          <circle
            key={r}
            cx="80"
            cy="50"
            r={r}
            className={`sketch__stroke sketch-ring sketch-delay-${String(ring * 2)}`}
          />
        ))}
      </Art>
    </Page>
  ),
  'silk-background': () => (
    <Page>
      <Art className="sketch-drift">
        {times(7).map((line) => (
          <path
            key={line}
            d={`M-20 ${String(14 + line * 12)}C30 ${String(-6 + line * 12)} 60 ${String(44 + line * 12)} 100 ${String(18 + line * 12)}S160 ${String(-2 + line * 12)} 190 ${String(22 + line * 12)}`}
            className="sketch__stroke"
          />
        ))}
      </Art>
    </Page>
  ),
  'smoke-background': () => (
    <Page>
      <Art className="sketch__soft">
        {blob(40, 90, 30, 'text', 'sketch-drift')}
        {blob(66, 70, 22, 'text', 'sketch-drift-back')}
        {blob(120, 88, 34, 'text', 'sketch-drift')}
      </Art>
    </Page>
  ),
  'topography-background': () => (
    <Page>
      <Art className="sketch-drift">
        {[1, 2, 3, 4].map((level) => (
          <g key={level}>
            <ellipse
              cx="30"
              cy="28"
              rx={level * 12}
              ry={level * 8}
              transform="rotate(-20 30 28)"
              className="sketch__stroke"
            />
            <ellipse
              cx="134"
              cy="78"
              rx={level * 13}
              ry={level * 7}
              transform="rotate(25 134 78)"
              className="sketch__stroke"
            />
          </g>
        ))}
      </Art>
    </Page>
  ),
}
