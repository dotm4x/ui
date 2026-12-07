import type { ComponentProps } from 'react'

export type FieldsetRootProps = Omit<ComponentProps<'fieldset'>, 'className'> & {
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export type FieldsetLegendProps = ComponentProps<'legend'>
