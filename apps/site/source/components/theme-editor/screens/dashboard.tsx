'use client'

import { Badge, Button, Chart, Plus, SegmentedControl } from '@rayscale/frontier'
import type { ReactElement } from 'react'

import { money, Panel } from './parts.tsx'

const figures = [
  ['Revenue', money(48250), '+12.5%', 'Up this month'],
  ['New customers', '1,234', '-20%', 'Acquisition needs attention'],
  ['Active accounts', '45,678', '+12.5%', 'Strong retention'],
  ['Growth rate', '4.5%', '+4.5%', 'Meets projections'],
] as const

const visitors = [186, 305, 237, 273, 209, 314, 262, 390, 285, 340, 298, 420].map(
  (desktop, index) => ({
    week: `W${String(index + 1)}`,
    desktop,
    mobile: Math.round(desktop * (0.45 + (index % 3) * 0.12)),
  }),
)

const documents = [
  ['Cover page', 'Cover', 'In process', 'Ada Park'],
  ['Table of contents', 'Index', 'Done', 'Ada Park'],
  ['Executive summary', 'Narrative', 'Done', 'Noah Kim'],
  ['Technical approach', 'Narrative', 'In process', 'Mia Chen'],
  ['Capabilities', 'Appendix', 'Not started', 'Noah Kim'],
] as const

const sections = ['Overview', 'Analytics', 'Customers', 'Projects', 'Team']

export function Dashboard(): ReactElement {
  return (
    <div className="screen screen-app">
      <nav aria-label="Example sections" className="screen-side">
        <strong>Northwind</strong>
        {sections.map((section, index) => (
          <span key={section} data-active={index === 0}>
            {section}
          </span>
        ))}
      </nav>
      <div className="screen-main">
        <header className="screen-bar">
          <strong>Overview</strong>
          <Button size="small">
            <Plus />
            New report
          </Button>
        </header>
        <div className="screen-figures">
          {figures.map(([label, value, change, note]) => (
            <Panel key={label}>
              <div className="screen-bar">
                <span className="screen-muted">{label}</span>
                <Badge variant="outline">{change}</Badge>
              </div>
              <strong className="screen-figure">{value}</strong>
              <small className="screen-muted">{note}</small>
            </Panel>
          ))}
        </div>
        <Panel>
          <div className="screen-bar">
            <strong>Total visitors</strong>
            <SegmentedControl aria-label="Period" defaultValue="quarter" size="small">
              {[
                { label: '3 months', value: 'quarter' },
                { label: '30 days', value: 'month' },
                { label: '7 days', value: 'week' },
              ].map(({ label, ...option }) => (
                <SegmentedControl.Item key={option.value} {...option}>
                  {label}
                </SegmentedControl.Item>
              ))}
            </SegmentedControl>
          </div>
          <Chart
            data={visitors}
            xKey="week"
            config={{ desktop: { label: 'Desktop' }, mobile: { label: 'Mobile' } }}
          >
            <Chart.Plot aria-label="Visitors by week" height={220}>
              <Chart.Grid />
              <Chart.XAxis />
              <Chart.Area dataKey="desktop" />
              <Chart.Area dataKey="mobile" />
              <Chart.Tooltip />
            </Chart.Plot>
          </Chart>
        </Panel>
        <Panel className="screen-scroll">
          <table className="screen-table">
            <thead>
              <tr>
                <th>Section</th>
                <th>Type</th>
                <th>Status</th>
                <th>Reviewer</th>
              </tr>
            </thead>
            <tbody>
              {documents.map(([name, type, status, reviewer]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>
                    <Badge variant="outline">{type}</Badge>
                  </td>
                  <td>
                    <Badge variant={status === 'Done' ? 'default' : 'secondary'}>{status}</Badge>
                  </td>
                  <td>{reviewer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </div>
  )
}
