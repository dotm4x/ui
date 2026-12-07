import type { ForwardRefExoticComponent, RefAttributes } from 'react'

import { FieldsetLegend, FieldsetRoot } from './parts/root.js'
import type { FieldsetRootProps } from './types.js'

import './fieldset.css'

export type { FieldsetLegendProps, FieldsetRootProps } from './types.js'

export interface FieldsetComponent extends ForwardRefExoticComponent<
  FieldsetRootProps & RefAttributes<HTMLFieldSetElement>
> {
  /** Accessible name/legend for the enclosing fieldset. */
  Legend: typeof FieldsetLegend
}

export const Fieldset: FieldsetComponent = Object.assign(FieldsetRoot, {
  Legend: FieldsetLegend,
})
