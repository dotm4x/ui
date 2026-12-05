import { createContext, useContext } from 'react'

import { type ColorState, useColorState } from './hooks/use-color-state.js'
import type { ColorValueProps } from './types.js'

export interface TcolorPickerContextValue extends ColorState {
  readonly disabled: boolean
}

export const colorPickerContext = createContext<TcolorPickerContextValue | null>(null)

/**
 * The color a part works on: the one from `ColorPicker` when there is one, otherwise one that
 * the part keeps from its own props.
 */
export function useColorControl(
  props: ColorValueProps & { disabled?: boolean | undefined },
): TcolorPickerContextValue {
  const context = useContext(colorPickerContext)
  const own = useColorState(props)

  const disabled = (context?.disabled ?? false) || (props.disabled ?? false)

  return { ...(context ?? own), disabled }
}
