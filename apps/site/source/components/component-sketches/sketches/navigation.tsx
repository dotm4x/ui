import { B, C, Col, Lines, Mark, Panel, Row, times } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

const Tab = ({ order, on }: { order: number; on?: boolean }) => (
  <Col gap={4} w="auto" style={{ alignItems: 'center' }}>
    <B w={14} h={14} r="xs" ink={on} className={`sketch-pop sketch-delay-${String(order * 3)}`} />
    <B w={20} h={4} ink={on} />
  </Col>
)

export const navigation: Sketches = {
  'bottom-navigation': () => (
    <span className="sketch__screen" style={{ justifyContent: 'flex-end' }}>
      <Row gap={0} style={{ justifyContent: 'space-around' }} className="sketch__bar">
        <Tab on order={0} />
        <Tab order={1} />
        <Tab order={2} />
        <Tab order={3} />
      </Row>
    </span>
  ),
  breadcrumb: () => (
    <Row gap={6}>
      <B w={30} className="sketch-reveal" />
      <Mark d="right" />
      <B w={34} className="sketch-reveal sketch-delay-3" />
      <Mark d="right" />
      <B w={38} ink className="sketch-reveal sketch-delay-6" />
    </Row>
  ),
  footer: () => (
    <span className="sketch__screen" style={{ justifyContent: 'flex-end' }}>
      <Row gap={14} className="sketch__bar" style={{ alignItems: 'flex-start' }}>
        <B w={22} h={10} r="xs" ink />
        {times(3).map((column) => (
          <Col
            key={column}
            gap={5}
            w="auto"
            className={`sketch-reveal sketch-delay-${String(column * 3)}`}
          >
            <B w={24} ink />
            <Lines of={[30, 22]} />
          </Col>
        ))}
      </Row>
    </span>
  ),
  header: () => (
    <span className="sketch__screen">
      <Row gap={8} className="sketch__bar sketch__bar--top">
        <B w={20} h={10} r="xs" ink />
        <B w={22} />
        <B w={22} />
        <B w={30} h={14} r="sm" ink style={{ marginInlineStart: 'auto' }} />
      </Row>
      <Col gap={6} className="sketch-bob" style={{ padding: 10 }}>
        <Lines of={['60%', '80%']} />
      </Col>
    </span>
  ),
  link: () => (
    <Col gap={3} w="auto">
      <B w={90} h={8} ink />
      <B w={90} h={2} ink className="sketch-underline" />
    </Col>
  ),
  'navigation-menu': () => (
    <Col gap={6} w={160} style={{ alignItems: 'center' }}>
      <Row gap={10} w="auto">
        <B w={28} ink />
        <Mark d="down" />
        <B w={28} />
        <B w={28} />
      </Row>
      <Panel w="100%" className="sketch-appear">
        <span className="sketch__grid" style={{ '--_columns': 2 } as object}>
          {times(4).map((item) => (
            <Row key={item} gap={5}>
              <B w={12} h={12} r="xs" ink={item === 0} />
              <B w={40} />
            </Row>
          ))}
        </span>
      </Panel>
    </Col>
  ),
  pager: () => (
    <Row gap={8} w={160}>
      <Panel w="50%">
        <Mark d="left" className="sketch-nudge-back" />
        <B w={44} ink />
      </Panel>
      <Panel w="50%" style={{ alignItems: 'flex-end' }}>
        <Mark d="right" className="sketch-nudge" />
        <B w={36} ink />
      </Panel>
    </Row>
  ),
  pagination: () => (
    <Row gap={4} w="auto">
      <Mark d="left" />
      {times(4).map((page) => (
        <span key={page} className={`sketch__tile sketch-pick sketch-delay-${String(page * 4)}`}>
          <B w={6} h={8} ink={page === 1} />
        </span>
      ))}
      <Mark d="right" />
    </Row>
  ),
  sidebar: () => (
    <span className="sketch__screen sketch__screen--row">
      <Col gap={8} className="sketch__aside sketch-aside">
        <B w={14} h={14} r="xs" ink />
        {times(3).map((item) => (
          <Row key={item} gap={6}>
            <B w={10} h={10} r="xs" ink={item === 0} />
            <B w={36} />
          </Row>
        ))}
      </Col>
      <Col gap={6} style={{ padding: 10 }}>
        <Lines of={['70%', '90%', '55%']} />
      </Col>
    </span>
  ),
  'skip-link': () => (
    <Col gap={6} w={140}>
      <Panel w="70%">
        <B w={60} ink />
      </Panel>
      <B w="100%" h={2} />
      <B w="80%" h={2} />
    </Col>
  ),
  stepper: () => (
    <Row gap={4} w={150}>
      <C s={16} ink />
      <B h={2} ink />
      <C s={16} ink />
      <B h={2} className="sketch-fill" />
      <C s={16} />
    </Row>
  ),
  'table-of-contents': () => (
    <Row gap={10} w="auto" style={{ alignItems: 'stretch' }}>
      <span className="sketch__rail">
        <span className="sketch__marker sketch-marker" />
      </span>
      <Col gap={9} w={90}>
        <B w={60} ink />
        <B w={74} />
        <B w={48} />
        <B w={66} />
      </Col>
    </Row>
  ),
  tabs: () => (
    <Col gap={8} w={140}>
      <span className="sketch__segments">
        <span className="sketch__segment-ring sketch-slide-segment" />
        {times(3).map((tab) => (
          <span key={tab} className="sketch__segment">
            <B w={26} />
          </span>
        ))}
      </span>
      <Panel>
        <Lines of={['80%', '60%']} />
      </Panel>
    </Col>
  ),
  tree: () => (
    <Col gap={8} w={120}>
      <Row gap={6}>
        <Mark d="down" />
        <B w={50} ink />
      </Row>
      <Col gap={8} className="sketch__branch sketch-unfold">
        <B w={60} />
        <B w={46} />
      </Col>
      <Row gap={6}>
        <Mark d="right" />
        <B w={58} ink />
      </Row>
    </Col>
  ),
}
