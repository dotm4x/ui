import { Fieldset as BaseFieldset } from '@base-ui/react/fieldset'
import { forwardRef } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import type { FieldsetLegendProps, FieldsetRootProps } from '../types.js'

export const FieldsetRoot = forwardRef<HTMLFieldSetElement, FieldsetRootProps>(
  function FieldsetRoot({ className, ...props }, ref) {
    return (
      <BaseFieldset.Root {...props} ref={ref} className={classNames('m4x-fieldset', className)} />
    )
  },
)

export const FieldsetLegend = forwardRef<HTMLLegendElement, FieldsetLegendProps>(
  function FieldsetLegend({ className, ...props }, ref) {
    return <legend {...props} ref={ref} className={classNames('m4x-fieldset__legend', className)} />
  },
)
