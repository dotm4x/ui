import type { ReactElement } from 'react'

import { colorPickerContext } from '../context.js'
import { useColorState } from '../hooks/use-color-state.js'
import type { ColorPickerRootProps } from '../types.js'

/** Holds the color and shares it with the parts inside. It renders no element of its own. */
export function ColorPickerRoot({
  children,
  disabled = false,
  ...props
}: ColorPickerRootProps): ReactElement {
  const state = useColorState(props)

  return (
    <colorPickerContext.Provider value={{ ...state, disabled }}>
      {children}
    </colorPickerContext.Provider>
  )
}
