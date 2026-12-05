import type { ComponentProps } from 'react'

export type TFieldsetRootProps = Omit<ComponentProps<'fieldset'>, 'className'> & {
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export type TFieldsetLegendProps = ComponentProps<'legend'>
