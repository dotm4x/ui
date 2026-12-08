import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'

import { Pen } from './pen.js'
import type { BlobsBackgroundProps } from './types.js'

import './blobs-background.css'

export type { BlobsBackgroundProps } from './types.js'

const names = ['Ada', 'Grace', 'Alan', 'Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken', 'Hedy']

/** Characters that bounce off one another and can be thrown. */
export const BlobsBackground = forwardRef<HTMLDivElement, BlobsBackgroundProps>(
  function BlobsBackground(
    {
      seeds = names,
      expression,
      accessories,
      cast,
      gravity,
      speed,
      interactive,
      className,
      ...props
    },
    ref,
  ) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-blobs-background', className)}
        layer={<Pen {...{ seeds, expression, accessories, cast, gravity, speed, interactive }} />}
      />
    )
  },
)
