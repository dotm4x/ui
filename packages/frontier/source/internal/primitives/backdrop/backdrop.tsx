import { type ComponentPropsWithoutRef, forwardRef, type ReactNode } from 'react'

import { classNames } from '../../helpers/class-names.js'

import './backdrop.css'

export type BackdropProps = ComponentPropsWithoutRef<'div'> & {
  /** What is drawn behind the content. */
  layer: ReactNode
}

/**
 * What every background shares: a layer behind the content, hidden from assistive technology, and
 * the place of the pointer in `--_x` and `--_y` for the layer to answer to.
 */
export const Backdrop = forwardRef<HTMLDivElement, BackdropProps>(function Backdrop(
  { layer, children, className, onPointerMove, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={classNames('frontier-backdrop', className)}
      onPointerMove={(event) => {
        onPointerMove?.(event)
        // Written straight to the element: a render for each movement would be wasted.
        const box = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--_x', `${String(event.clientX - box.left)}px`)
        event.currentTarget.style.setProperty('--_y', `${String(event.clientY - box.top)}px`)
      }}
    >
      <div aria-hidden="true" className="frontier-backdrop__layer">
        {layer}
      </div>
      <div className="frontier-backdrop__content">{children}</div>
    </div>
  )
})
