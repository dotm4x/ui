import { B, Btn, C, Col, Cursor, Lines, Mark, Panel, Row, times } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

const Picture = ({ w = 80, h = 54, className = '' }) => (
  <svg
    className={`sketch__picture ${className}`}
    style={{ inlineSize: w, blockSize: h }}
    viewBox="0 0 40 28"
    preserveAspectRatio="xMidYMax slice"
  >
    <rect x="0" y="0" width="40" height="28" />
    <path d="M0 24l11-11 8 8 7-6 14 13H0z" />
    <circle cx="30" cy="8" r="3" />
  </svg>
)

const Player = ({ video }: { video?: boolean }) => (
  <Col gap={6} w={150}>
    {video && <Picture w={150} h={62} />}
    <Panel>
      <Row gap={8}>
        <svg className="sketch__play" viewBox="0 0 10 10">
          <path d="M2 1l7 4-7 4z" />
        </svg>
        <span className="sketch__slider">
          <B h={4} />
          <B h={4} ink className="sketch__range sketch-progress" />
        </span>
      </Row>
    </Panel>
  </Col>
)

const TableRows = ({ sortable }: { sortable?: boolean }) => (
  <Panel w={160}>
    <Row gap={12}>
      <Row gap={3} w={48}>
        <B w={30} ink />
        {sortable && <Mark d="down" className="sketch-turn" />}
      </Row>
      <B w={36} ink />
      <B w={28} ink />
    </Row>
    <B h={1} />
    {times(3).map((row) => (
      <Row key={row} gap={12} className={row === 1 ? 'sketch__item' : ''}>
        <B w={48} className={`sketch-fill sketch-delay-${String(row * 3)}`} />
        <B w={36} />
        <B w={28} />
      </Row>
    ))}
  </Panel>
)

export const content: Sketches = {
  accordion: () => (
    <Col gap={0} w={140} className="sketch__divided">
      <Col gap={7}>
        <Row style={{ justifyContent: 'space-between' }}>
          <B w={64} ink />
          <Mark d="down" className="sketch-turn" />
        </Row>
        <Lines of={['100%', '70%']} />
      </Col>
      {times(2).map((item) => (
        <Row key={item} style={{ justifyContent: 'space-between' }}>
          <B w={52} />
          <Mark d="right" />
        </Row>
      ))}
    </Col>
  ),
  'audio-player': () => <Player />,
  avatar: () => (
    <Row gap={10}>
      <span className="sketch__avatar">
        <span className="sketch__eyes sketch-blink-eyes">
          <C s={5} ink />
          <C s={5} ink />
        </span>
      </span>
    </Row>
  ),
  'avatar-group': () => (
    <span className="sketch__stack">
      {times(4).map((face) => (
        <C key={face} s={30} ink={face === 3} className="sketch-spread" />
      ))}
    </span>
  ),
  badge: () => (
    <Row gap={6} w="auto">
      <span className="sketch__chip">
        <C s={6} ink className="sketch-blink" />
        <B w={30} />
      </span>
      <B w={40} h={16} ink />
    </Row>
  ),
  card: () => (
    <Panel w={120} className="sketch-bob">
      <B w={50} h={8} ink />
      <Lines of={['100%', '80%']} />
      <B h={26} r="sm" />
      <Btn w="100%" />
    </Panel>
  ),
  carousel: () => (
    <Col gap={8} w={160} style={{ alignItems: 'center' }}>
      <span className="sketch__viewport">
        <span className="sketch__strip sketch-carousel">
          {times(3).map((slide) => (
            <Picture key={slide} w={104} h={58} />
          ))}
        </span>
      </span>
      <Row gap={4} w="auto">
        <B w={14} h={5} ink />
        <C s={5} />
        <C s={5} />
      </Row>
    </Col>
  ),
  chart: () => (
    <Row gap={7} w="auto" style={{ alignItems: 'flex-end', blockSize: 70 }}>
      {[30, 52, 40, 66, 46, 58].map((h, bar) => (
        <B
          key={bar}
          w={12}
          h={h}
          r="xs"
          ink={bar === 3}
          className={`sketch-grow sketch-delay-${String(bar)}`}
        />
      ))}
    </Row>
  ),
  'code-block': () => (
    <Panel w={150}>
      <Row style={{ justifyContent: 'space-between' }}>
        <B w={24} />
        <B w={10} h={10} r="xs" />
      </Row>
      <Row gap={5} className="sketch-reveal">
        <B w={24} ink />
        <B w={46} />
      </Row>
      <Row gap={5} className="sketch-reveal sketch-delay-2" style={{ paddingInlineStart: 10 }}>
        <B w={36} />
        <B w={28} ink />
      </Row>
      <Row gap={5} className="sketch-reveal sketch-delay-4" style={{ paddingInlineStart: 10 }}>
        <B w={20} />
        <B w={50} />
      </Row>
      <B w={14} ink />
    </Panel>
  ),
  collapsible: () => (
    <Panel w={140}>
      <Row style={{ justifyContent: 'space-between' }}>
        <B w={60} ink />
        <Mark d="down" className="sketch-turn" />
      </Row>
      <Col gap={6} className="sketch-unfold">
        <Lines of={['100%', '70%']} />
      </Col>
    </Panel>
  ),
  'color-swatch': () => (
    <Row gap={8} w="auto">
      {['info', 'success', 'warning', 'danger'].map((tone, index) => (
        <span
          key={tone}
          className={`sketch__swatch sketch__swatch--${tone} sketch-pop sketch-delay-${String(index * 3)}`}
        />
      ))}
    </Row>
  ),
  'credit-card': () => (
    <span className="sketch__credit sketch-tilt">
      <B w={22} h={16} r="xs" ink />
      <Row gap={6}>
        <Lines of={[22, 22, 22, 22]} />
      </Row>
      <Row style={{ justifyContent: 'space-between' }}>
        <B w={46} />
        <Row gap={0} w="auto">
          <C s={14} />
          <C s={14} ink style={{ marginInlineStart: -6 }} />
        </Row>
      </Row>
    </span>
  ),
  'data-table': () => <TableRows sortable />,
  'description-list': () => (
    <Col gap={9} w={140}>
      {[40, 56, 30].map((value, row) => (
        <Row key={row} style={{ justifyContent: 'space-between' }}>
          <B w={36} />
          <B w={value} ink className={`sketch-reveal sketch-delay-${String(row * 3)}`} />
        </Row>
      ))}
    </Col>
  ),
  disclosure: () => (
    <Col gap={8} w={130}>
      <Row gap={6}>
        <Mark d="right" className="sketch-quarter" />
        <B w={60} ink />
      </Row>
      <Col gap={6} className="sketch-unfold" style={{ paddingInlineStart: 18 }}>
        <Lines of={['100%', '75%']} />
      </Col>
    </Col>
  ),
  'guide-frame': () => (
    <span className="sketch__guides">
      <C s={5} className="sketch__corner sketch-pop sketch-delay-0" />
      <C s={5} className="sketch__corner sketch-pop sketch-delay-3" />
      <C s={5} className="sketch__corner sketch-pop sketch-delay-6" />
      <C s={5} className="sketch__corner sketch-pop sketch-delay-9" />
      <B w={50} ink />
      <B w={70} />
    </span>
  ),
  'image-compare': () => (
    <span className="sketch__compare">
      <Picture w={130} h={80} />
      <span className="sketch__after sketch-compare">
        <Picture w={130} h={80} className="sketch__picture--ink" />
      </span>
    </span>
  ),
  'image-cropper': () => (
    <span className="sketch__compare">
      <Picture w={130} h={80} />
      <span className="sketch__crop sketch-crop" />
    </span>
  ),
  'image-zoom': () => (
    <span className="sketch__compare">
      <Picture w={100} h={66} className="sketch-zoom" />
    </span>
  ),
  'infinite-canvas': () => (
    <span className="sketch__screen sketch__dotted sketch-pan">
      <Panel w={54} style={{ position: 'absolute', left: 20, top: 22 }}>
        <B w={26} ink />
      </Panel>
      <Panel w={54} style={{ position: 'absolute', right: 22, bottom: 22 }}>
        <B w={32} />
      </Panel>
    </span>
  ),
  item: () => (
    <Panel w={160}>
      <Row gap={8}>
        <B w={26} h={26} r="sm" />
        <Col gap={6}>
          <B w={56} ink />
          <B w={80} />
        </Col>
        <Mark d="right" className="sketch-nudge" />
      </Row>
    </Panel>
  ),
  lightbox: () => (
    <span className="sketch__screen sketch__scrim">
      <Row gap={10} w="auto" className="sketch__above">
        <Mark d="left" />
        <Picture w={90} h={60} className="sketch-appear" />
        <Mark d="right" />
      </Row>
    </span>
  ),
  'locale-provider': () => (
    <Col gap={8} w={130}>
      <Row gap={6}>
        <svg className="sketch__globe" viewBox="0 0 16 16">
          <path d="M8 1.500a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM1.500 8h13M8 1.500c3 3.500 3 9.500 0 13M8 1.500c-3 3.500-3 9.500 0 13" />
        </svg>
        <B w={22} h={8} ink />
      </Row>
      <Col gap={6} className="sketch-mirror">
        <B w="90%" />
        <B w="60%" />
        <B w="75%" />
      </Col>
    </Col>
  ),
  magnifier: () => (
    <span className="sketch__compare">
      <Picture w={130} h={80} />
      <span className="sketch__lens sketch-wander" />
    </span>
  ),
  'media-player': () => <Player video />,
  'model-viewer': () => (
    <svg className="sketch__cube sketch-turn-cube" viewBox="0 0 48 48">
      <path d="M24 5l17 9v20l-17 9-17-9V14zM7 14l17 9 17-9M24 23v20" />
    </svg>
  ),
  'number-flow': () => (
    <Row gap={4} w="auto">
      {times(4).map((digit) => (
        <span key={digit} className="sketch__roll sketch__roll--tall">
          <span className={`sketch-roll sketch-delay-${String(digit)}`}>
            <B w={14} h={20} r="xs" ink />
            <B w={14} h={20} r="xs" />
            <B w={14} h={20} r="xs" ink />
          </span>
        </span>
      ))}
    </Row>
  ),
  'qr-code': () => (
    <span className="sketch__qr">
      {Array.from({ length: 49 }, (_, cell) =>
        '1110111101010111100110001001011101011100101110101'.charAt(cell),
      ).map((bit, cell) => (
        <B key={cell} w={8} h={8} r="xs" ink={bit === '1'} />
      ))}
    </span>
  ),
  resizable: () => (
    <span className="sketch__split">
      <Col gap={6} className="sketch__pane sketch-resize">
        <Lines of={['80%', '60%']} />
      </Col>
      <span className="sketch__handle" />
      <Col gap={6} className="sketch__pane">
        <Lines of={['70%', '90%']} />
      </Col>
    </span>
  ),
  'scroll-area': () => (
    <Row gap={8} w="auto" style={{ alignItems: 'stretch' }}>
      <span className="sketch__window">
        <Col gap={9} className="sketch-scroll">
          <Lines of={[90, 70, 84, 60, 92, 74, 80, 66]} />
        </Col>
      </span>
      <span className="sketch__rail">
        <span className="sketch__marker sketch-marker" />
      </span>
    </Row>
  ),
  separator: () => (
    <Col gap={10} w={120}>
      <B w={70} ink />
      <B h={1} className="sketch__line sketch-underline" />
      <Row gap={10} w="auto">
        <B w={28} />
        <B w={1} h={14} className="sketch__line" />
        <B w={28} />
      </Row>
    </Col>
  ),
  shortcut: () => (
    <Row gap={6} w="auto">
      <span className="sketch__key sketch-press">
        <B w={14} ink />
      </span>
      <span className="sketch__key sketch-press">
        <B w={7} h={8} ink />
      </span>
    </Row>
  ),
  sortable: () => (
    <Col gap={6} w={130}>
      {times(3).map((row) => (
        <Panel key={row} className={['sketch-sort-down', 'sketch-sort-up'][row]}>
          <Row gap={8}>
            <C s={5} />
            <B w={[60, 44, 70][row]} ink={row === 0} />
          </Row>
        </Panel>
      ))}
    </Col>
  ),
  stat: () => (
    <Panel w={110}>
      <B w={44} />
      <B w={64} h={18} r="xs" ink className="sketch-underline" />
      <Row gap={4}>
        <svg className="sketch__mark sketch-rise" viewBox="0 0 12 12">
          <path d="M6 10V2M3 5l3-3 3 3" />
        </svg>
        <B w={40} />
      </Row>
    </Panel>
  ),
  table: () => <TableRows />,
  timeline: () => (
    <Col gap={12} w={130} className="sketch__timeline">
      {times(3).map((event) => (
        <Row key={event} gap={10}>
          <C s={9} ink={event < 2} className={`sketch-pop sketch-delay-${String(event * 3)}`} />
          <Col gap={4}>
            <B w={[54, 70, 46][event]} ink />
            <B w={36} h={4} />
          </Col>
        </Row>
      ))}
    </Col>
  ),
  'video-player': () => (
    <span className="sketch__compare">
      <Picture w={150} h={92} />
      <span className="sketch__big-play sketch-pulse">
        <svg className="sketch__play" viewBox="0 0 10 10">
          <path d="M2 1l7 4-7 4z" />
        </svg>
      </span>
      <span className="sketch__video-bar">
        <B h={3} ink className="sketch-progress" />
      </span>
      <Cursor style={{ right: 18, bottom: 14 }} />
    </span>
  ),
}
