import type { ReactElement } from 'react'

import { colorPanelContext } from '../context.js'
import { useColorState } from '../hooks/use-color-state.js'
import type { ColorPanelRootProps } from '../types.js'

/** Holds the color and shares it with the parts inside. It renders no element of its own. */
export function ColorPanelRoot({
  children,
  disabled = false,
  ...props
}: ColorPanelRootProps): ReactElement {
  const state = useColorState(props)

  return (
    <colorPanelContext.Provider value={{ ...state, disabled }}>
      {children}
    </colorPanelContext.Provider>
  )
}
