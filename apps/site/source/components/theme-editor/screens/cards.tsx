'use client'

import { Button, Calendar, Chart, Input, Switch } from '@rayscale/frontier'
import { type ReactElement, useState } from 'react'

import { money, Panel } from './parts.js'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']
const revenue = [8200, 9100, 8800, 8500, 8300, 8900, 9300, 15231]
const subscribers = [400, 900, 1700, 2300, 900, 1900, 700, 800]
const trend = months.map((month, index) => ({
  month,
  revenue: revenue[index] ?? 0,
  subscribers: subscribers[index] ?? 0,
}))
const minutes = [400, 320, 210, 300, 190, 280, 170, 240, 300, 200, 310, 190, 350].map(
  (calories, index) => ({ day: String(index + 1), calories }),
)

function Figure({
  label,
  value,
  change,
  dataKey,
  area = false,
}: {
  label: string
  value: string
  change: string
  dataKey: 'revenue' | 'subscribers'
  area?: boolean
}): ReactElement {
  return (
    <Panel>
      <span className="screen-muted">{label}</span>
      <strong className="screen-figure">{value}</strong>
      <small className="screen-muted">{change}</small>
      <Chart.Root data={trend} xKey="month" config={{ [dataKey]: { label } }}>
        <Chart.Plot
          aria-label={`${label} by month`}
          height={80}
          margin={{ top: 8, right: 8, bottom: 4, left: 8 }}
        >
          {area ? <Chart.Area dataKey={dataKey} /> : <Chart.Line dataKey={dataKey} />}
          <Chart.Tooltip />
        </Chart.Plot>
      </Chart.Root>
    </Panel>
  )
}

export function Cards(): ReactElement {
  const [goal, setGoal] = useState(350)

  return (
    <div className="screen screen-cards">
      <Figure
        label="Total revenue"
        value={money(15231.89)}
        change="+20.1% from last month"
        dataKey="revenue"
      />
      <Figure
        area
        label="Subscriptions"
        value="+2,350"
        change="+180.1% from last month"
        dataKey="subscribers"
      />
      <Panel>
        <Calendar
          defaultMonth={new Date(2025, 5, 1)}
          locale="en-US"
          rangeEnd={new Date(2025, 5, 13)}
          rangeStart={new Date(2025, 5, 5)}
          value={null}
        />
      </Panel>
      <Panel>
        <strong>Move goal</strong>
        <span className="screen-muted">Set your daily activity goal.</span>
        <div className="screen-stepper">
          <Button
            aria-label="Less"
            size="icon-small"
            variant="outline"
            onClick={() => {
              setGoal(goal - 10)
            }}
          >
            -
          </Button>
          <strong className="screen-figure">{goal}</strong>
          <Button
            aria-label="More"
            size="icon-small"
            variant="outline"
            onClick={() => {
              setGoal(goal + 10)
            }}
          >
            +
          </Button>
        </div>
        <Chart.Root data={minutes} xKey="day" config={{ calories: { label: 'Calories' } }}>
          <Chart.Plot aria-label="Calories by day" height={90}>
            <Chart.Bar dataKey="calories" />
          </Chart.Plot>
        </Chart.Root>
        <Button variant="secondary">Set goal</Button>
      </Panel>
      <Panel>
        <strong>Create an account</strong>
        <span className="screen-muted">Use your email to get started.</span>
        <Input label="Email" placeholder="you@example.com" />
        <Input label="Password" type="password" />
        <Button>Create account</Button>
      </Panel>
      <Panel>
        <strong>Cookie settings</strong>
        <Switch defaultChecked label="Strictly necessary" />
        <Switch label="Analytics" />
        <Switch label="Marketing" />
        <Button variant="outline">Save preferences</Button>
      </Panel>
    </div>
  )
}
