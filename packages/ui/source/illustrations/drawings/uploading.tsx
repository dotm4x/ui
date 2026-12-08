import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { arc, Sheet } from './sheet.js'

/** The outline of a cloud, one puff after another. */
const cloud = [
  ...arc(3.9, 2.6, 1.1, 90, 280, 10),
  ...arc(5.7, 1.7, 1.6, 205, 335, 10),
  ...arc(7.8, 2.4, 1.3, 270, 450, 10),
]
const beats = [900, 900, 900, 1800]
const percent = [0, 33, 66, 100]

/** Pages rising into a cloud, for what is uploading or being processed. */
export function UploadingDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(beats, animate, 2)
  const done = percent[step] ?? 0

  return (
    <Sheet {...props} ref={ref} code={`${String(done)}%`}>
      <Blueprint.Path points={cloud} closed />
      <Blueprint.Layer shown={step === 3} delay={300}>
        <Blueprint.Path
          points={[
            [5.1, 2.3],
            [5.8, 3],
            [7, 1.7],
          ]}
          ink="accent"
        />
      </Blueprint.Layer>
      {/* One page for each third: it waits below, then rises into the cloud and is gone. */}
      {[0, 1, 2].map((page) => {
        const sent = step > page
        const x = 2.6 + page * 2.6
        const left = sent ? 5.3 : x
        const top = sent ? 2.2 : 4.6

        return (
          <Blueprint.Layer key={page} shown={!sent}>
            <Blueprint.Path
              points={[
                [left, top],
                [left + 1, top],
                [left + 1.5, top + 0.5],
                [left + 1.5, top + 1.9],
                [left, top + 1.9],
              ]}
              closed
            />
            <Blueprint.Path
              points={[
                [left + 1, top],
                [left + 1, top + 0.5],
                [left + 1.5, top + 0.5],
              ]}
            />
            <Blueprint.Line from={[left + 0.3, top + 1]} to={[left + 1.2, top + 1]} ink="ghost" />
            <Blueprint.Line
              from={[left + 0.3, top + 1.4]}
              to={[left + 1.2, top + 1.4]}
              ink="ghost"
            />
          </Blueprint.Layer>
        )
      })}
      <Blueprint.Line from={[6, 4.4]} to={[6, 3.55]} />
      <Blueprint.Path
        points={[
          [5.65, 3.9],
          [6, 3.55],
          [6.35, 3.9],
        ]}
      />
      <Blueprint.Shape x={2} y={7.3} width={8} height={0.4} radius={0.2} />
      <Blueprint.Shape
        x={2}
        y={7.3}
        width={Math.max((8 * done) / 100, 0.4)}
        height={0.4}
        radius={0.2}
        ink="accent"
        hatched
      />
    </Sheet>
  )
}
