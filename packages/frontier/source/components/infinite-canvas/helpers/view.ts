import type { TCanvasView } from '../types.js'

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/** Changes the scale and keeps what is under `point` where it is. */
export function zoomAround(
  view: TCanvasView,
  zoom: number,
  point: { x: number; y: number },
): TCanvasView {
  const ratio = zoom / view.zoom

  return {
    zoom,
    x: point.x - (point.x - view.x) * ratio,
    y: point.y - (point.y - view.y) * ratio,
  }
}

/** The view that shows the width of the content, centered, with room around it. */
export function fitWidth(
  content: { width: number; height: number },
  canvas: { width: number; height: number },
  minZoom: number,
  padding = 32,
): TCanvasView {
  const room = canvas.width - padding * 2
  const zoom = content.width > 0 && room > 0 ? clamp(room / content.width, minZoom, 1) : 1

  return {
    zoom,
    x: (canvas.width - content.width * zoom) / 2,
    y: Math.max(padding, (canvas.height - content.height * zoom) / 2),
  }
}
