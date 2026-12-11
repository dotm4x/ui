import { B, Btn, C, Col, Cursor, Field, Lines, Mark, Panel, Row, times } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

const Items = ({ widths }: { widths: number[] }) => (
  <>
    {widths.map((w, index) => (
      <Row key={index} gap={6} className={index === 1 ? 'sketch__item' : ''}>
        <B w={8} h={8} r="xs" />
        <B w={w} ink={index === 1} />
      </Row>
    ))}
  </>
)

const Modal = () => (
  <Panel w={120} className="sketch__above sketch-appear">
    <B w={60} h={8} ink />
    <Lines of={['100%', '75%']} />
    <Row gap={5} style={{ justifyContent: 'flex-end' }}>
      <Btn w={30} ink={false} />
      <Btn w={34} />
    </Row>
  </Panel>
)

export const overlays: Sketches = {
  'about-dialog': () => (
    <Panel w={120} style={{ alignItems: 'center' }}>
      <C s={18} />
      <B w={52} ink />
      <B w={32} />
      <B w="100%" h={10} />
      <B w="100%" h={10} />
    </Panel>
  ),
  'alert-dialog': () => (
    <span className="sketch__screen sketch__scrim">
      <Modal />
    </span>
  ),
  command: () => (
    <Panel w={150} className="sketch-appear">
      <Row gap={6}>
        <C s={10} />
        <B w={46} ink className="sketch-type" />
      </Row>
      <B h={1} />
      {times(3).map((row) => (
        <Row
          key={row}
          style={{ justifyContent: 'space-between' }}
          className={row === 0 ? 'sketch__item' : ''}
        >
          <B w={64} ink={row === 0} />
          <B w={14} />
        </Row>
      ))}
    </Panel>
  ),
  'context-menu': () => (
    <span className="sketch__drop">
      <Panel w={96} className="sketch__above sketch-appear">
        <Items widths={[44, 56, 36]} />
      </Panel>
      <Cursor style={{ left: 24, top: 18 }} />
    </span>
  ),
  'cursor-card': () => (
    <span className="sketch__follow sketch-follow">
      <Cursor />
      <Panel w={80} style={{ marginBlockStart: 14, marginInlineStart: 10 }}>
        <B w={36} ink />
        <B w={56} />
      </Panel>
    </span>
  ),
  dialog: () => (
    <span className="sketch__screen sketch__scrim">
      <Modal />
    </span>
  ),
  'dropdown-menu': () => (
    <Col gap={4} w={110}>
      <Field>
        <B w={46} ink />
        <Mark d="down" />
      </Field>
      <Panel className="sketch-appear">
        <Items widths={[50, 62, 40]} />
      </Panel>
    </Col>
  ),
  'hover-card': () => (
    <Col gap={6} w={130} style={{ alignItems: 'center' }}>
      <Panel w="100%" className="sketch-appear">
        <Row gap={8}>
          <C s={24} />
          <Col gap={5}>
            <B w={50} ink />
            <B w={70} />
          </Col>
        </Row>
      </Panel>
      <B w={44} h={3} ink />
    </Col>
  ),
  menubar: () => (
    <Col gap={4} w={150}>
      <Panel>
        <Row gap={14}>
          <B w={22} ink />
          <B w={22} />
          <B w={22} />
        </Row>
      </Panel>
      <Panel w={90} className="sketch-appear">
        <Items widths={[40, 52, 34]} />
      </Panel>
    </Col>
  ),
  popover: () => (
    <Col gap={6} w={130} style={{ alignItems: 'center' }}>
      <Btn w={50} />
      <Panel w="100%" className="sketch-appear">
        <B w={50} ink />
        <Field>
          <B w={60} />
        </Field>
      </Panel>
    </Col>
  ),
  sheet: () => (
    <span className="sketch__screen sketch__scrim">
      <Col gap={7} className="sketch__sheet sketch-sheet">
        <B w={44} h={8} ink />
        <Lines of={[56, 62, 40]} />
        <Btn w="100%" />
      </Col>
    </span>
  ),
  'shortcuts-dialog': () => (
    <Panel w={150}>
      <B w="100%" h={12} />
      <Row gap={4}>
        <B w={60} />
        <B w={16} h={10} ink />
        <B w={16} h={10} ink />
      </Row>
      <Row gap={4}>
        <B w={80} />
        <B w={16} h={10} ink />
      </Row>
    </Panel>
  ),
  tooltip: () => (
    <Col gap={6} w="auto" style={{ alignItems: 'center' }}>
      <span className="sketch__tip sketch-appear">
        <B w={46} />
      </span>
      <span className="sketch__tile sketch__tile--on">
        <B w={14} h={14} r="xs" ink />
      </span>
    </Col>
  ),
  tour: () => (
    <span className="sketch__screen sketch__scrim" style={{ gap: 6 }}>
      <span className="sketch__spot">
        <Btn w={40} />
      </span>
      <Panel w={104} className="sketch__above sketch-appear">
        <B w={50} ink />
        <B w={76} />
        <Row gap={3}>
          <C s={5} ink />
          <C s={5} />
          <C s={5} />
        </Row>
      </Panel>
    </span>
  ),
  'welcome-dialog': () => (
    <Panel w={150} style={{ alignItems: 'center' }}>
      <C s={22} />
      <B w={70} ink />
      <B w={100} />
      <Row gap={4}>
        <B w={14} h={5} ink />
        <C s={5} />
        <C s={5} />
      </Row>
    </Panel>
  ),
}
