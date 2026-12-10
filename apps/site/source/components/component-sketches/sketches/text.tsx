// Words are blocks here, and the block does what the component does to them.
import { B, Col, Cursor, Row, times } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

const Words = ({ of, className }: { of: number[]; className?: (index: number) => string }) => (
  <Row gap={6} w="auto">
    {of.map((w, index) => (
      <B key={index} w={w} h={12} r="xs" ink className={className?.(index)} />
    ))}
  </Row>
)

const Digits = ({ className }: { className: string }) => (
  <Row gap={4} w="auto">
    {times(3).map((digit) => (
      <span key={digit} className="sketch__roll sketch__roll--tall">
        <span className={`${className} sketch-delay-${String(digit * 2)}`}>
          <B w={16} h={20} r="xs" ink />
          <B w={16} h={20} r="xs" />
          <B w={16} h={20} r="xs" ink />
        </span>
      </span>
    ))}
  </Row>
)

const Letters = ({ className }: { className: string }) => (
  <Row gap={3} w="auto">
    {times(8).map((letter) => (
      <B
        key={letter}
        w={9}
        h={14}
        r="xs"
        ink
        className={`${className} sketch-delay-${String(letter % 6)}`}
      />
    ))}
  </Row>
)

export const text: Sketches = {
  'number-wheel': () => (
    <span className="sketch__wheel">
      <Digits className="sketch-roll" />
    </span>
  ),
  'text-counter': () => <Digits className="sketch-count" />,
  'text-gradient': () => (
    <Col gap={8} w={130}>
      <B h={14} r="xs" className="sketch__gradient sketch-gradient" />
      <B w="70%" h={14} r="xs" className="sketch__gradient sketch-gradient" />
    </Col>
  ),
  'text-highlight': () => (
    <span className="sketch__marked">
      <span className="sketch__marker-pen sketch-mark" />
      <Words of={[30, 50, 36]} />
    </span>
  ),
  'text-morph': () => (
    <Row gap={6} w="auto">
      <B w={36} h={12} r="xs" ink />
      <B w={48} h={12} r="xs" ink className="sketch-morph" />
    </Row>
  ),
  'text-reveal': () => (
    <Words
      of={[28, 44, 22, 36]}
      className={(index) => `sketch-reveal sketch-delay-${String(index * 2)}`}
    />
  ),
  'text-roll': () => <Letters className="sketch-flip" />,
  'text-rotate': () => (
    <Row gap={6} w="auto">
      <B w={40} h={12} r="xs" />
      <span className="sketch__roll sketch__roll--word">
        <span className="sketch-roll">
          <B w={52} h={12} r="xs" ink />
          <B w={34} h={12} r="xs" ink />
          <B w={52} h={12} r="xs" ink />
        </span>
      </span>
    </Row>
  ),
  'text-scramble': () => <Letters className="sketch-scramble" />,
  'text-scroll': () => (
    <span className="sketch__viewport" style={{ inlineSize: 160 }}>
      <span className="sketch__strip sketch-marquee">
        <Words of={[46, 30, 54]} />
        <Words of={[46, 30, 54]} />
      </span>
    </span>
  ),
  'text-shimmer': () => (
    <Col gap={8} w={130}>
      <B h={12} r="xs" className="sketch-shine" />
      <B w="70%" h={12} r="xs" className="sketch-shine" />
    </Col>
  ),
  'text-spotlight': () => (
    <span className="sketch__marked">
      <Words of={[40, 28, 48]} className={() => 'sketch__dim sketch-light'} />
      <Cursor className="sketch-sweep" style={{ left: 8, top: 10 }} />
    </span>
  ),
  'text-typing': () => (
    <Row gap={3} w={130}>
      <B w={90} h={12} r="xs" ink className="sketch-type" />
      <span className="sketch__caret sketch__caret--tall" />
    </Row>
  ),
  heading: () => (
    <Col gap={6} w={120}>
      <B w={90} h={16} r="xs" ink />
      <B w={60} h={8} r="xs" />
    </Col>
  ),
  text: () => (
    <Row gap={6} w="auto">
      <B w={44} h={10} r="xs" ink />
      <B w={30} h={10} r="xs" />
    </Row>
  ),
  paragraph: () => (
    <Col gap={6} w={120}>
      <B w={110} h={8} r="xs" />
      <B w={120} h={8} r="xs" />
      <B w={80} h={8} r="xs" />
    </Col>
  ),
  'text-weight-hover': () => (
    <Row gap={5} w="auto" style={{ alignItems: 'flex-end' }}>
      {times(6).map((letter) => (
        <B
          key={letter}
          w={6}
          h={20}
          r="xs"
          ink
          className={`sketch-weight sketch-delay-${String(letter)}`}
        />
      ))}
    </Row>
  ),
}
