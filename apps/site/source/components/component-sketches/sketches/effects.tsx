// Every effect acts on the same card or button, so that one can be told from another.
import { B, Btn, C, Col, Cursor, Panel, Row, times } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

const Subject = ({
  className,
  children,
}: {
  className?: string
  children?: Parameters<typeof Panel>[0]['children']
}) => (
  <Panel w={96} h={64} className={`sketch__subject ${className ?? ''}`}>
    <B w={44} ink />
    <B w={70} />
    <B w={56} />
    {children}
  </Panel>
)

export const effects: Sketches = {
  'auto-height': () => (
    <Panel w={120}>
      <B w={50} ink />
      <Col gap={6} className="sketch-unfold">
        <B />
        <B w="80%" />
        <B w="65%" />
      </Col>
    </Panel>
  ),
  'beam-effect': () => (
    <span className="sketch__beam">
      <Subject />
    </span>
  ),
  'blur-effect': () => <Subject className="sketch-blur" />,
  'click-effect': () => (
    <span className="sketch__clicked">
      <Btn w={64} className="sketch-press" />
      <span className="sketch__ripple sketch-ripple" />
      <Cursor style={{ left: 38, top: 10 }} />
    </span>
  ),
  'fade-effect': () => <Subject className="sketch-fade" />,
  'float-effect': () => (
    <Col gap={8} w="auto" style={{ alignItems: 'center' }}>
      <Subject className="sketch-float" />
      <B w={60} h={4} className="sketch-shadow" />
    </Col>
  ),
  'highlight-effect': () => (
    <span className="sketch__segments sketch__segments--wide">
      <span className="sketch__segment-ring sketch-slide-segment" />
      {times(3).map((item) => (
        <span key={item} className="sketch__segment">
          <B w={26} />
        </span>
      ))}
    </span>
  ),
  'magnetic-effect': () => (
    <span className="sketch__clicked">
      <Btn w={64} className="sketch-magnet" />
      <Cursor className="sketch-magnet-cursor" style={{ left: 66, top: 2 }} />
    </span>
  ),
  'marquee-effect': () => (
    <span className="sketch__viewport" style={{ inlineSize: 170 }}>
      <span className="sketch__strip sketch-marquee">
        {times(8).map((item) => (
          <span key={item} className="sketch__chip">
            <B w={30} />
          </span>
        ))}
      </span>
    </span>
  ),
  'particles-effect': () => (
    <span className="sketch__clicked">
      <Btn w={56} />
      {times(8).map((particle) => (
        <span
          key={particle}
          className={`sketch__particle sketch-burst sketch__particle--${String(particle)}`}
        />
      ))}
    </span>
  ),
  'scroll-progress': () => (
    <span className="sketch__screen">
      <span className="sketch__video-bar sketch__video-bar--top">
        <B h={4} ink className="sketch-progress" />
      </span>
      <span className="sketch__window" style={{ margin: 12 }}>
        <Col gap={9} className="sketch-scroll">
          <B w="60%" ink />
          <B />
          <B w="85%" />
          <B w="70%" />
          <B w="90%" />
          <B w="55%" />
          <B />
          <B w="75%" />
        </Col>
      </span>
    </span>
  ),
  'shake-effect': () => <Subject className="sketch-shake" />,
  'shine-effect': () => <Subject className="sketch-shine" />,
  'slide-effect': () => <Subject className="sketch-slide" />,
  'spotlight-effect': () => (
    <span className="sketch__clicked">
      <Subject>
        <span className="sketch__glow sketch-wander" />
      </Subject>
      <Cursor className="sketch-wander" style={{ left: 40, top: 26 }} />
    </span>
  ),
  'spring-effect': () => (
    <Row gap={0} w="auto">
      <Subject className="sketch-spring" />
    </Row>
  ),
  swap: () => (
    <span className="sketch__tile sketch__tile--on">
      <span className="sketch__swap">
        <B w={16} h={16} r="xs" ink className="sketch-out" />
        <C s={16} ink className="sketch-in" />
      </span>
    </span>
  ),
  'tilt-effect': () => <Subject className="sketch-tilt" />,
  'zoom-effect': () => <Subject className="sketch-zoom" />,
}
