import { type CSSProperties, type PointerEvent, type ReactElement, useState } from 'react'

import type { CssCustomProperties } from '../../../internal/helpers/css-custom-properties.js'
import { Inline } from '../../../layout/inline/index.js'
import { CursorCard } from '../../../overlays/cursor-card/cursor-card.js'
import { useChart, useChartPlot } from '../context.js'
import { readValue } from '../helpers/series.js'
import type { ChartTooltipInfo, ChartTooltipProps } from '../types.js'

function formatValue(
  value: number | null,
  key: string,
  valueFormat: ChartTooltipProps['valueFormat'],
): string {
  if (value === null) {
    return '—'
  }

  return valueFormat ? valueFormat(value, key) : value.toLocaleString()
}

function DefaultContent({
  info,
  valueFormat,
}: {
  info: ChartTooltipInfo
  valueFormat: ChartTooltipProps['valueFormat']
}): ReactElement {
  return (
    <div className="m4x-chart__tooltip">
      <div className="m4x-chart__tooltip-label">{info.label}</div>
      <ul className="m4x-chart__tooltip-list">
        {info.items.map((item) => {
          const style: CSSProperties & CssCustomProperties = { '--_series-color': item.color }

          return (
            <Inline render={<li />} wrap={false} key={item.key} style={style}>
              <span className="m4x-chart__swatch" aria-hidden="true" />
              <span className="m4x-chart__tooltip-name">{item.label}</span>
              <span className="m4x-chart__tooltip-value">
                {formatValue(item.value, item.key, valueFormat)}
              </span>
            </Inline>
          )
        })}
      </ul>
    </div>
  )
}

export function ChartTooltip({
  children,
  side = 'top',
  valueFormat,
  ...props
}: ChartTooltipProps): ReactElement {
  const chart = useChart()
  const { innerHeight, innerWidth, setActiveIndex, xScale } = useChartPlot()
  const [shownIndex, setShownIndex] = useState(0)
  const datum = chart.data[shownIndex]

  function track(event: PointerEvent<SVGRectElement>) {
    const step = xScale.step()

    if (!(step > 0) || chart.data.length === 0) {
      return
    }

    const x = event.clientX - event.currentTarget.getBoundingClientRect().left
    const index = Math.min(chart.data.length - 1, Math.max(0, Math.floor(x / step)))

    setShownIndex(index)
    setActiveIndex(index)
  }

  const info: ChartTooltipInfo | null = datum
    ? {
        datum,
        index: shownIndex,
        items: chart.series.map((series) => ({
          color: series.color,
          key: series.key,
          label: series.label,
          value: readValue(datum, series.key),
        })),
        label: chart.labels[shownIndex] ?? '',
      }
    : null

  return (
    <CursorCard followAxis="x">
      <CursorCard.Zone>
        <rect
          className="m4x-chart__zone"
          x={0}
          y={0}
          width={innerWidth}
          height={innerHeight}
          onPointerMove={track}
          onPointerLeave={() => {
            setActiveIndex(null)
          }}
        />
      </CursorCard.Zone>
      <CursorCard.Content side={side} {...props}>
        {info &&
          (children ? children(info) : <DefaultContent info={info} valueFormat={valueFormat} />)}
      </CursorCard.Content>
    </CursorCard>
  )
}
