import { B, Btn, C, Mark, Panel, Row } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

export const actions: Sketches = {
  button: () => (
    <Row gap={8}>
      <Btn w={64} className="sketch-press" />
      <Btn w={48} ink={false} />
    </Row>
  ),
  'copy-button': () => (
    <Panel w={150}>
      <Row style={{ justifyContent: 'space-between' }}>
        <B w={80} />
        <span className="sketch__swap">
          <B w={12} h={12} r="xs" ink className="sketch-out" />
          <Mark d="check" className="sketch-in" />
        </span>
      </Row>
    </Panel>
  ),
  toolbar: () => (
    <Panel w="auto">
      <Row gap={6}>
        <B w={18} h={18} r="sm" ink />
        <B w={18} h={18} r="sm" className="sketch-fill sketch-delay-3" />
        <B w={18} h={18} r="sm" className="sketch-fill sketch-delay-6" />
        <B w={1} h={14} />
        <C s={14} />
        <C s={14} />
      </Row>
    </Panel>
  ),
}
