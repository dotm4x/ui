import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { Sheet } from './sheet.js'

/*
 * The components of the library with the measures they are built with. Each one takes its form, then
 * its details are constructed and noted, then it does what it does.
 */

type Box = readonly [width: number, height: number, radius: number]

const forms: readonly { name: string; box: Box; width: string; height: string }[] = [
  { name: '.button', box: [6, 2.25, 0.625], width: '96px', height: '36px' },
  { name: '.input', box: [8, 2.25, 0.625], width: '128px', height: '36px' },
  { name: '.switch', box: [5, 3, 1.5], width: '30px', height: '18px' },
  { name: '.checkbox', box: [3.5, 3.5, 0.75], width: '16px', height: '16px' },
  { name: '.tabs', box: [9, 2.25, 0.625], width: '144px', height: '36px' },
  { name: '.card', box: [8, 5, 1], width: '128px', height: '80px' },
]
// For each form: take it, construct it, let it act.
const beats = forms.flatMap(() => [900, 900, 1500])

/** Six components of the library, each turning into the next. */
export function ComponentsDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(beats, animate, 2)
  const index = Math.floor(step / 3)
  const built = step % 3 > 0
  const acting = step % 3 === 2
  const form = forms[index] ?? { name: '', box: [6, 2.25, 0.625] as Box, width: '', height: '' }
  const [width, height, radius] = form.box
  const left = 5 - width / 2
  const right = 5 + width / 2
  const top = 3 - height / 2
  const bottom = 3 + height / 2
  const is = (name: string): boolean => built && form.name === name
  const on = form.name === '.switch' && acting
  const tab = form.name === '.tabs' && acting ? 1 : 0

  return (
    <Sheet {...props} ref={ref} shift={[1, 1]} code={form.name}>
      <Blueprint.Shape
        x={left}
        y={top}
        width={width}
        height={height}
        radius={radius}
        guides
        points
      />
      <Blueprint.Cross at={[5, -1.25]} />
      <Blueprint.Dimension from={[left, -0.75]} to={[right, -0.75]} label={form.width} />
      <Blueprint.Dimension from={[10.75, top]} to={[10.75, bottom]} label={form.height} />

      <Blueprint.Layer shown={is('.button')}>
        <Blueprint.Shape x={3.5} y={2.7} width={3} height={0.6} radius={0.15} />
        <Blueprint.Line from={[3.5, top]} to={[3.5, bottom]} ink="ghost" />
        <Blueprint.Line from={[6.5, top]} to={[6.5, bottom]} ink="ghost" />
        <Blueprint.Dimension from={[2, 4.9]} to={[3.5, 4.9]} label="14px" />
      </Blueprint.Layer>

      <Blueprint.Layer shown={is('.input')}>
        {/* The focus ring grows out of the field. */}
        <Blueprint.Shape
          x={left - (acting ? 0.375 : 0)}
          y={top - (acting ? 0.375 : 0)}
          width={width + (acting ? 0.75 : 0)}
          height={height + (acting ? 0.75 : 0)}
          radius={radius + (acting ? 0.375 : 0)}
          ink="ghost"
        />
        <Blueprint.Line from={[acting ? 4.75 : 1.75, 2.55]} to={[acting ? 4.75 : 1.75, 3.45]} />
        <Blueprint.Shape x={1.75} y={2.75} width={acting ? 2.75 : 0} height={0.5} radius={0.1} />
        <Blueprint.Label at={[5, 5.1]}>ring 3px</Blueprint.Label>
      </Blueprint.Layer>

      <Blueprint.Layer shown={built && form.name === '.switch'}>
        <Blueprint.Shape
          x={on ? 4.75 : 2.75}
          y={1.75}
          width={2.5}
          height={2.5}
          radius={1.25}
          points
        />
        <Blueprint.Shape x={2.75} y={1.75} width={2.5} height={2.5} radius={1.25} ink="ghost" />
        <Blueprint.Dimension from={[4, 5.25]} to={[6, 5.25]} label="14px" />
      </Blueprint.Layer>

      <Blueprint.Layer shown={is('.checkbox')}>
        <Blueprint.Line from={[4.1, 3.05]} to={[acting ? 4.75 : 4.1, acting ? 3.7 : 3.05]} />
        <Blueprint.Line
          from={[acting ? 4.75 : 4.1, acting ? 3.7 : 3.05]}
          to={[acting ? 6 : 4.1, acting ? 2.35 : 3.05]}
        />
        <Blueprint.Label at={[5, 5.4]}>r 4px</Blueprint.Label>
      </Blueprint.Layer>

      <Blueprint.Layer shown={is('.tabs')}>
        <Blueprint.Shape
          x={0.75 + tab * 2.9}
          y={2.125}
          width={2.7}
          height={1.75}
          radius={0.375}
          points
        />
        {[0, 1, 2].map((place) => (
          <Blueprint.Shape
            key={place}
            x={1.35 + place * 2.9}
            y={2.8}
            width={1.5}
            height={0.4}
            radius={0.1}
            ink="ghost"
          />
        ))}
        <Blueprint.Dimension from={[0.75, 5]} to={[3.45, 5]} label="43px" />
      </Blueprint.Layer>

      <Blueprint.Layer shown={is('.card')}>
        <Blueprint.Shape x={2} y={1.5} width={acting ? 3.5 : 1} height={0.5} radius={0.1} />
        <Blueprint.Shape
          x={2}
          y={2.4}
          width={acting ? 6 : 1}
          height={0.35}
          radius={0.1}
          ink="ghost"
        />
        <Blueprint.Line from={[1, 3.9]} to={[acting ? 9 : 1, 3.9]} />
        <Blueprint.Shape x={6.5} y={4.4} width={2} height={0.7} radius={0.25} points />
        <Blueprint.Label at={[2.6, 4.75]}>r 14px</Blueprint.Label>
      </Blueprint.Layer>
    </Sheet>
  )
}
