import { B, Btn, C, Col, Field, Lines, Mark, Panel, Row, times } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

const Typed = ({ w = 60 }: { w?: number }) => (
  <Row gap={2} w="auto">
    <B w={w} ink className="sketch-type" />
    <span className="sketch__caret" />
  </Row>
)

const Chip = () => (
  <span className="sketch__chip">
    <B w={18} />
    <Mark d="x" />
  </span>
)

const Labelled = ({ children }: { children?: Parameters<typeof Col>[0]['children'] }) => (
  <Col gap={6} w={140}>
    <B w={40} ink />
    {children}
  </Col>
)

const Month = () => (
  <Panel>
    <span className="sketch__grid" style={{ '--_columns': 7 } as object}>
      {times(14).map((day) => (
        <B key={day} h={7} r="xs" ink={day === 9} className={day === 10 ? 'sketch-fill' : ''} />
      ))}
    </span>
  </Panel>
)

export const fields: Sketches = {
  'choice-picker': () => (
    <Col gap={6} w={140}>
      <Field>
        <B w={60} ink />
        <Mark d="down" />
      </Field>
      <span className="sketch__grid" style={{ '--_columns': 3 } as object}>
        {times(3).map((card) => (
          <Panel key={card} h={34} className={`sketch-pick sketch-delay-${String(card * 4)}`} />
        ))}
      </span>
    </Col>
  ),
  'color-panel': () => (
    <Panel w={130}>
      <span className="sketch__spectrum">
        <C s={10} className="sketch__ring-dot sketch-wander" />
      </span>
      <span className="sketch__hue" />
    </Panel>
  ),
  'color-picker': () => (
    <Col gap={6} w={130}>
      <Field>
        <span className="sketch__swatch sketch-hue" />
        <B w={60} />
      </Field>
      <Panel>
        <span className="sketch__spectrum" style={{ blockSize: 44 }} />
      </Panel>
    </Col>
  ),
  combobox: () => (
    <Col gap={4} w={150}>
      <Field>
        <Chip />
        <Chip />
        <span className="sketch__caret sketch-blink" />
      </Field>
      <Panel>
        <Lines of={[80, 60]} />
      </Panel>
    </Col>
  ),
  'control-group': () => (
    <span className="sketch__joined">
      <Field w={92}>
        <B w={40} />
      </Field>
      <Btn w={36} className="sketch-press" />
    </span>
  ),
  'date-picker': () => (
    <Col gap={4} w={130}>
      <Field>
        <B w={56} ink />
        <B w={11} h={11} r="xs" />
      </Field>
      <Month />
    </Col>
  ),
  'date-range-picker': () => (
    <Col gap={4} w={150}>
      <Field>
        <B w={40} ink />
        <B w={8} />
        <B w={40} ink className="sketch-fill" />
      </Field>
      <Panel>
        <span className="sketch__grid" style={{ '--_columns': 7 } as object}>
          {times(14).map((day) => (
            <B key={day} h={7} r="xs" ink={day >= 2 && day <= 8} />
          ))}
        </span>
      </Panel>
    </Col>
  ),
  'emoji-picker': () => (
    <Col gap={6} w={130}>
      <Field>
        <C s={14} ink className="sketch-pop" />
        <B w={50} />
      </Field>
      <Panel>
        <span className="sketch__grid" style={{ '--_columns': 6 } as object}>
          {times(12).map((face) => (
            <C key={face} s={12} />
          ))}
        </span>
      </Panel>
    </Col>
  ),
  field: () => (
    <Labelled>
      <Field>
        <Typed />
      </Field>
      <B w={90} />
    </Labelled>
  ),
  fieldset: () => (
    <span className="sketch__fieldset">
      <B w={36} ink className="sketch__legend" />
      <Field>
        <Typed w={50} />
      </Field>
      <Field>
        <B w={70} />
      </Field>
    </span>
  ),
  'file-upload': () => (
    <span className="sketch__drop">
      <svg className="sketch__upload sketch-rise" viewBox="0 0 16 16">
        <path d="M8 11V3M5 6l3-3 3 3M3 13h10" />
      </svg>
      <B w={70} />
    </span>
  ),
  form: () => (
    <Col gap={6} w={130}>
      <B w={34} ink />
      <Field>
        <B w={60} />
      </Field>
      <B w={44} ink />
      <Field>
        <B w={40} />
      </Field>
      <Btn w="100%" className="sketch-press" />
    </Col>
  ),
  'inline-edit': () => (
    <Row gap={8}>
      <span className="sketch__editable">
        <Typed w={70} />
      </span>
      <Mark d="check" />
    </Row>
  ),
  input: () => (
    <Field w={140}>
      <Typed w={70} />
    </Field>
  ),
  'input-group': () => (
    <Field w={150}>
      <C s={11} />
      <Typed w={56} />
      <B w={22} h={14} r="xs" style={{ marginInlineStart: 'auto' }} />
    </Field>
  ),
  'search-field': () => (
    <Field w={150}>
      <C s={11} />
      <Typed w={56} />
      <B w={22} h={14} r="xs" style={{ marginInlineStart: 'auto' }} />
    </Field>
  ),
  'input-otp': () => (
    <Row gap={5}>
      {times(5).map((slot) => (
        <span key={slot} className="sketch__slot">
          {slot < 4 && <C s={7} ink className={`sketch-digit sketch-delay-${String(slot)}`} />}
        </span>
      ))}
    </Row>
  ),
  label: () => (
    <Col gap={6} w={120}>
      <B w={54} h={8} ink />
      <Field>
        <Typed w={48} />
      </Field>
    </Col>
  ),
  'mentions-input': () => (
    <Col gap={4} w={140}>
      <Field>
        <B w={30} />
        <B w={34} h={12} r="xs" ink className="sketch-pop" />
        <span className="sketch__caret" />
      </Field>
      <Panel>
        {times(2).map((person) => (
          <Row key={person} gap={6}>
            <C s={10} ink={person === 0} />
            <B w={60} />
          </Row>
        ))}
      </Panel>
    </Col>
  ),
  'number-field': () => (
    <Field w={110} style={{ justifyContent: 'space-between' }}>
      <B w={10} h={2} />
      <span className="sketch__roll">
        <span className="sketch-roll">
          <B w={24} h={8} ink />
          <B w={18} h={8} ink />
          <B w={24} h={8} ink />
        </span>
      </span>
      <Mark d="plus" />
    </Field>
  ),
  'password-input': () => (
    <Field w={140} style={{ justifyContent: 'space-between' }}>
      <Row gap={4} w="auto">
        {times(6).map((dot) => (
          <C key={dot} s={6} ink className={`sketch-digit sketch-delay-${String(dot)}`} />
        ))}
      </Row>
      <svg className="sketch__mark" viewBox="0 0 12 12">
        <path d="M1 6s2-3.5 5-3.5S11 6 11 6 9 9.500 6 9.500 1 6 1 6z" />
      </svg>
    </Field>
  ),
  'phone-input': () => (
    <Field w={150}>
      <B w={16} h={11} r="xs" ink />
      <Mark d="down" />
      <B w={1} h={14} />
      <Typed w={60} />
    </Field>
  ),
  'rich-text-editor': () => (
    <Panel w={150}>
      <Row gap={4}>
        <B w={12} h={12} r="xs" ink />
        <B w={12} h={12} r="xs" />
        <B w={12} h={12} r="xs" />
        <B w={12} h={12} r="xs" />
      </Row>
      <B h={1} />
      <B w={70} h={8} ink />
      <Lines of={['100%', '85%']} />
      <Typed w={40} />
    </Panel>
  ),
  'signature-pad': () => (
    <Panel w={150} h={80}>
      <svg className="sketch__signature" viewBox="0 0 120 40">
        <path
          className="sketch-sign"
          pathLength={1}
          d="M6 30c10-4 16-26 22-22s-8 28 2 24 12-18 18-14-2 14 8 11 10-12 16-9 0 10 12 7 14-10 30-12"
        />
      </svg>
      <B h={1} />
    </Panel>
  ),
  'tags-input': () => (
    <Field w={160}>
      <Chip />
      <Chip />
      <span className="sketch-pop">
        <Chip />
      </span>
    </Field>
  ),
  textarea: () => (
    <Panel w={140} h={76}>
      <Lines of={['90%', '70%']} />
      <Typed w={48} />
    </Panel>
  ),
  'time-picker': () => (
    <Col gap={4} w={110}>
      <Field>
        <B w={18} ink />
        <C s={3} />
        <B w={18} ink />
        <C s={11} style={{ marginInlineStart: 'auto' }} />
      </Field>
      <Panel>
        <Row gap={14} style={{ justifyContent: 'center' }}>
          <Col gap={5} w="auto" className="sketch-bob">
            <Lines of={[18, 18, 18]} />
          </Col>
          <Col gap={5} w="auto" className="sketch-bob sketch-delay-5">
            <Lines of={[18, 18, 18]} />
          </Col>
        </Row>
      </Panel>
    </Col>
  ),
  'voice-recorder': () => (
    <Field w={150}>
      <C s={10} ink className="sketch-blink" />
      <Row gap={3}>
        {[6, 12, 18, 9, 14, 20, 11, 7, 15, 10, 6, 12].map((h, bar) => (
          <B key={bar} w={3} h={h} className={`sketch-wave sketch-delay-${String(bar % 6)}`} />
        ))}
      </Row>
    </Field>
  ),
}
