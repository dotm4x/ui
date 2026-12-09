import { forwardRef } from 'react'

import { ColorSwatch } from '../../../content/color-swatch/color-swatch.js'
import { useColorControl } from '../context.js'
import { toCssColor } from '../helpers/color.js'
import type { ColorPanelPreviewProps } from '../types.js'

export const ColorPanelPreview = forwardRef<HTMLSpanElement, ColorPanelPreviewProps>(
  function ColorPanelPreview({ label, ...props }, ref) {
    const { color, value } = useColorControl({})

    return <ColorSwatch {...props} ref={ref} color={toCssColor(color)} label={label ?? value} />
  },
)
