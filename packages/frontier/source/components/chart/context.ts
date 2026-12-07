import type { ScaleBand, ScaleLinear } from 'd3-scale'
import { createContext, useContext } from 'react'

import type { ChartDatum, ChartMargin } from './types.js'

export interface ChartSeries {
  readonly color: string
  readonly key: string
  readonly label: string
}

export interface ChartContextValue {
  readonly data: readonly ChartDatum[]
  readonly labels: readonly string[]
  readonly series: readonly ChartSeries[]
  readonly xKey: string
}

export interface ChartPlotContextValue {
  readonly activeIndex: number | null
  readonly barKeys: readonly string[]
  readonly height: number
  readonly innerHeight: number
  readonly innerWidth: number
  readonly margin: ChartMargin
  readonly registerBar: (key: string) => () => void
  readonly setActiveIndex: (index: number | null) => void
  readonly width: number
  readonly xScale: ScaleBand<number>
  readonly yScale: ScaleLinear<number, number>
}

export const chartContext = createContext<ChartContextValue | null>(null)

export const chartPlotContext = createContext<ChartPlotContextValue | null>(null)

export function useChart(): ChartContextValue {
  const context = useContext(chartContext)

  if (!context) {
    throw new Error('Chart parts must be rendered inside Chart.')
  }

  return context
}

export function useChartPlot(): ChartPlotContextValue {
  const context = useContext(chartPlotContext)

  if (!context) {
    throw new Error('Chart marks, axes, and the tooltip must be rendered inside Chart.Plot.')
  }

  return context
}

/** The series of a key, or a neutral one for a key the chart was not configured with. */
export function useChartSeries(key: string): ChartSeries {
  const { series } = useChart()

  return (
    series.find((item) => item.key === key) ?? {
      color: 'var(--frontier-color-chart-1)',
      key,
      label: key,
    }
  )
}
