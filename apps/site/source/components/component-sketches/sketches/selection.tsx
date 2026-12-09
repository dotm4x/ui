import { B, C, Col, Field, Lines, Mark, Panel, Row, times } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

const Check = ({ on, w, className }: { w: number; on?: boolean; className?: string }) => (
  <Row gap={8}>
    <B w={12} h={12} r="xs" ink={on} className={className} />
    <B w={w} />
  </Row>
)

const Radio = ({ on, w }: { w: number; on?: boolean }) => (
  <Row gap={8}>
    <C s={12} ink={on} className={`sketch-pop sketch-delay-${String(Math.round(w / 8))}`} />
    <B w={w} />
  </Row>
)

const Toggle = ({ on, className }: { on?: boolean; className?: string }) => (
  <span className={`sketch__track ${on ? 'sketch__track--on' : ''} ${className ?? ''}`}>
    <span className="sketch__thumb" />
  </span>
)

export const selection: Sketches = {
  calendar: () => (
    <Panel w={132}>
      <Row style={{ justifyContent: 'space-between' }}>
        <Mark d="left" />
        <B w={46} />
        <Mark d="right" />
      </Row>
      <span className="sketch__grid" style={{ '--_columns': 7 } as object}>
        {times(28).map((day) => (
          <B key={day} h={8} r="xs" ink={day === 17} className={day === 18 ? 'sketch-next' : ''} />
        ))}
      </span>
    </Panel>
  ),
  checkbox: () => (
    <Col gap={10} w="auto">
      <Check w={70} className="sketch-fill" />
      <Check on w={52} />
    </Col>
  ),
  'checkbox-group': () => (
    <Col gap={8} w={110}>
      <Check on w={60} />
      <Col gap={8} style={{ paddingInlineStart: 14 }}>
        <Check on w={52} />
        <Check w={64} className="sketch-fill" />
      </Col>
    </Col>
  ),
  'choice-grid': () => (
    <span className="sketch__grid" style={{ '--_columns': 2, inlineSize: 140 } as object}>
      {times(4).map((card) => (
        <Panel key={card} className={`sketch-pick sketch-delay-${String(card * 3)}`}>
          <B w={24} ink={card === 0} />
          <B w={38} />
        </Panel>
      ))}
    </span>
  ),
  'choice-list': () => (
    <Col gap={6} w={140}>
      {times(3).map((row) => (
        <Panel key={row} className={`sketch-pick sketch-delay-${String(row * 4)}`}>
          <Row style={{ justifyContent: 'space-between' }}>
            <B w={60} ink={row === 1} />
            {row === 1 && <Mark d="check" />}
          </Row>
        </Panel>
      ))}
    </Col>
  ),
  'emoji-grid': () => (
    <Panel w={140}>
      <Field>
        <B w={50} />
      </Field>
      <span className="sketch__grid" style={{ '--_columns': 6 } as object}>
        {times(18).map((face) => (
          <C key={face} s={14} ink={face === 8} className={face === 8 ? 'sketch-pop' : ''} />
        ))}
      </span>
    </Panel>
  ),
  'radio-group': () => (
    <Col gap={10} w="auto">
      <Radio on w={64} />
      <Radio w={48} />
      <Radio w={72} />
    </Col>
  ),
  rating: () => (
    <Row gap={6}>
      {times(5).map((star) => (
        <svg
          key={star}
          className={`sketch__star ${star < 3 ? 'sketch__star--on' : ''} ${star === 3 ? 'sketch-star' : ''}`}
          viewBox="0 0 16 16"
        >
          <path d="M8 1.5l2 4.2 4.5.6-3.3 3.1.8 4.5L8 11.7l-4 2.2.8-4.5L1.5 6.3 6 5.7z" />
        </svg>
      ))}
    </Row>
  ),
  'segmented-control': () => (
    <span className="sketch__segments">
      <span className="sketch__segment-ring sketch-slide-segment" />
      {times(3).map((part) => (
        <span key={part} className="sketch__segment">
          <B w={26} />
        </span>
      ))}
    </span>
  ),
  select: () => (
    <Col gap={4} w={130}>
      <Field>
        <B w={56} ink />
        <Mark d="down" />
      </Field>
      <Panel className="sketch-appear">
        <Lines of={[70, 54, 80]} />
      </Panel>
    </Col>
  ),
  slider: () => (
    <span className="sketch__slider">
      <B h={4} />
      <B h={4} ink className="sketch__range sketch-range" />
      <C s={14} ink className="sketch__knob sketch-knob" />
    </span>
  ),
  switch: () => (
    <Col gap={10} w="auto">
      <Row gap={8}>
        <Toggle on />
        <B w={50} />
      </Row>
      <Row gap={8}>
        <Toggle className="sketch-switch" />
        <B w={64} />
      </Row>
    </Col>
  ),
  toggle: () => (
    <span className="sketch__tile sketch-toggle">
      <B w={14} h={14} r="xs" ink />
    </span>
  ),
  'toggle-group': () => (
    <Row gap={2}>
      {times(3).map((part) => (
        <span key={part} className={`sketch__tile sketch-pick sketch-delay-${String(part * 4)}`}>
          <B w={14} h={14} r="xs" ink={part === 0} />
        </span>
      ))}
    </Row>
  ),
}
