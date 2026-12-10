// Blocks laid out as the component lays out its children.
import { B, Col, Row, times } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

const Cells = ({ of, w }: { of: number; w: number }) =>
  times(of).map((cell) => <B key={cell} w={w} h={14} r="xs" />)

export const layout: Sketches = {
  stack: () => (
    <Col gap={6} w="auto">
      <Cells of={3} w={80} />
    </Col>
  ),
  inline: () => (
    <Row gap={6} w="auto">
      <Cells of={3} w={34} />
    </Row>
  ),
  grid: () => (
    <Col gap={6} w="auto">
      {times(2).map((row) => (
        <Row key={row} gap={6} w="auto">
          <Cells of={3} w={30} />
        </Row>
      ))}
    </Col>
  ),
  container: () => (
    <Col gap={6} w={150}>
      <B w={100} h={14} r="xs" ink />
    </Col>
  ),
}
