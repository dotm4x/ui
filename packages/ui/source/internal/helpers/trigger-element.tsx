import { cloneElement, isValidElement, type ReactElement } from 'react'

import { Button } from '../../components/button/button.js'
import type { ButtonProps } from '../../components/button/types.js'

/** A trigger's own element, or a `Button` around anything else. The trigger's props reach either. */
export function triggerElement({ children, ...props }: ButtonProps): ReactElement<ButtonProps> {
  return isValidElement<ButtonProps>(children) ? (
    cloneElement(children, props)
  ) : (
    <Button {...props}>{children}</Button>
  )
}
