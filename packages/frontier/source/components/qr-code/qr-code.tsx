import { forwardRef, useMemo } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import { getQRCodeShapes } from './helpers/shapes.js'
import type { TQRCodeProps } from './types.js'

import './qr-code.css'

/**
 * A QR code drawn in SVG, with round modules, corner markers, colors, and a
 * logo. It stays dark on white in both modes, which scanners read best. It
 * throws when the value is too long for a code. It forwards its ref to the SVG.
 */
export const QRCode = forwardRef<SVGSVGElement, TQRCodeProps>(function QRCode(
  {
    background = 'var(--frontier-white)',
    className,
    color = 'var(--frontier-gray-900)',
    errorCorrection,
    eyeColor,
    eyeVariant,
    label,
    logo,
    logoSize,
    margin,
    size = 192,
    value,
    variant = 'rounded',
    ...props
  },
  ref,
) {
  const shapes = useMemo(
    () => getQRCodeShapes(value, { errorCorrection, eyeVariant, logo, logoSize, margin, variant }),
    [errorCorrection, eyeVariant, logo, logoSize, margin, value, variant],
  )
  const markerColor = eyeColor ?? color

  return (
    <svg
      {...props}
      ref={ref}
      className={classNames('frontier-qr-code', className)}
      role="img"
      aria-label={label ?? `QR code: ${value}`}
      width={size}
      height={size}
      viewBox={`0 0 ${String(shapes.side)} ${String(shapes.side)}`}
      shapeRendering={variant === 'square' ? 'crispEdges' : undefined}
    >
      <rect width={shapes.side} height={shapes.side} rx={shapes.radius} fill={background} />
      <path d={shapes.modules} fill={color} />
      <path d={shapes.eyes} fill={markerColor} fillRule="evenodd" />
      <path d={shapes.pupils} fill={markerColor} />
      {logo && shapes.logo && (
        <image
          href={logo}
          x={shapes.logo.start}
          y={shapes.logo.start}
          width={shapes.logo.side}
          height={shapes.logo.side}
        />
      )}
    </svg>
  )
})
