import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactNode, useState } from 'react'

import {
  CalendarDays,
  CalendarRange,
  Clock,
  Laptop,
  LayoutGrid,
  Moon,
  Sun,
} from '../../icons/index.js'

import { SegmentedControl, type SegmentedControlItemProps } from './segmented-control.js'

/** The items of a list of options, to write the stories as data. */
function items(
  options: readonly (Omit<SegmentedControlItemProps, 'children'> & { label: ReactNode })[],
) {
  return options.map(({ label, ...option }) => (
    <SegmentedControl.Item key={option.value} {...option}>
      {label}
    </SegmentedControl.Item>
  ))
}

const meta = {
  parameters: {
    layout: 'centered',
  },
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  args: {
    children: items([
      { label: 'Day', value: 'day' },
      { label: 'Week', value: 'week' },
      { label: 'Month', value: 'month' },
    ]),
    defaultValue: 'day',
    size: 'medium',
    disabled: false,
    'aria-label': 'Select period',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof SegmentedControl>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'The default segmented control with multiple options.',
      },
    },
  },
}

export const Sizes: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Segmented controls support small, medium, and large sizing.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <SegmentedControl size="small" defaultValue="day" aria-label="Small period">
        {[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
          { label: 'Month', value: 'month' },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>
      <SegmentedControl size="medium" defaultValue="day" aria-label="Medium period">
        {[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
          { label: 'Month', value: 'month' },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>
      <SegmentedControl size="large" defaultValue="day" aria-label="Large period">
        {[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
          { label: 'Month', value: 'month' },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>
    </div>
  ),
}

export const DifferentOptionCounts: StoryCase = {
  parameters: {
    docs: {
      description: { story: 'Shows the different option counts example of the segmented control.' },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <SegmentedControl defaultValue="monthly" aria-label="Billing cycle">
        {[
          { label: 'Monthly', value: 'monthly' },
          { label: 'Annually', value: 'annually' },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>
      <SegmentedControl defaultValue="overview" aria-label="Page section">
        {[
          { label: 'Overview', value: 'overview' },
          { label: 'Features', value: 'features' },
          { label: 'Pricing', value: 'pricing' },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>
      <SegmentedControl defaultValue="m" aria-label="Product size">
        {[
          { label: 'XS', value: 'xs' },
          { label: 'S', value: 's' },
          { label: 'M', value: 'm' },
          { label: 'L', value: 'l' },
          { label: 'XL', value: 'xl' },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>
    </div>
  ),
}

function ControlledDemo() {
  const [period, setPeriod] = useState('week')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <SegmentedControl
        value={period}
        onValueChange={setPeriod}
        aria-label="Controlled period selector"
      >
        {[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
          { label: 'Month', value: 'month' },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>
      <span
        style={{
          fontSize: '14px',
          color: 'var(--frontier-color-text-muted)',
        }}
      >
        Selected value: {period}
      </span>
    </div>
  )
}

export const Controlled: StoryCase = {
  parameters: {
    docs: { description: { story: 'Shows the controlled example of the segmented control.' } },
  },
  render: () => <ControlledDemo />,
}

export const Uncontrolled: StoryCase = {
  parameters: {
    docs: { description: { story: 'Shows the uncontrolled example of the segmented control.' } },
  },
  args: {
    defaultValue: 'month',
    'aria-label': 'Uncontrolled timeframe',
    children: items([
      { label: 'Day', value: 'day' },
      { label: 'Week', value: 'week' },
      { label: 'Month', value: 'month' },
    ]),
  },
}

export const WithIcons: StoryCase = {
  parameters: {
    docs: { description: { story: 'Shows the with icons example of the segmented control.' } },
  },
  render: () => (
    <SegmentedControl defaultValue="system" aria-label="Theme mode">
      {[
        { label: 'Light', value: 'light', icon: <Sun aria-hidden="true" /> },
        { label: 'Dark', value: 'dark', icon: <Moon aria-hidden="true" /> },
        {
          label: 'System',
          value: 'system',
          icon: <Laptop aria-hidden="true" />,
        },
      ].map(({ label, ...option }) => (
        <SegmentedControl.Item key={option.value} {...option}>
          {label}
        </SegmentedControl.Item>
      ))}
    </SegmentedControl>
  ),
}

export const IndividualDisabledOptions: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Shows the individual disabled options example of the segmented control.',
      },
    },
  },
  args: {
    defaultValue: 'standard',
    'aria-label': 'Delivery tier',
    children: items([
      { label: 'Standard', value: 'standard' },
      { label: 'Express', value: 'express', disabled: true },
      { label: 'Overnight', value: 'overnight' },
    ]),
  },
}

export const EntireControlDisabled: StoryCase = {
  parameters: {
    docs: {
      description: { story: 'Shows the entire control disabled example of the segmented control.' },
    },
  },
  args: {
    disabled: true,
    defaultValue: 'week',
    'aria-label': 'Disabled period selector',
    children: items([
      { label: 'Day', value: 'day' },
      { label: 'Week', value: 'week' },
      { label: 'Month', value: 'month' },
    ]),
  },
}

export const LongLabelsOrWiderLayout: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Shows the long labels or wider layout example of the segmented control.',
      },
    },
  },
  render: () => (
    <div style={{ maxWidth: '640px', width: '100%' }}>
      <SegmentedControl
        defaultValue="recommended"
        aria-label="Filter products"
        style={{ width: '100%' }}
      >
        {[
          { label: 'Recommended for you', value: 'recommended' },
          { label: 'Customer rating: High to low', value: 'rating' },
          { label: 'Brand new arrivals only', value: 'newest' },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>
    </div>
  ),
}

function InteractivePeriodDemo() {
  const [period, setPeriod] = useState('week')

  return (
    <div style={{ display: 'grid', gap: '16px', maxWidth: '400px' }}>
      <SegmentedControl label="Analytics Timeframe" value={period} onValueChange={setPeriod}>
        {[
          {
            label: 'Day',
            value: 'day',
            icon: <CalendarDays aria-hidden="true" />,
          },
          {
            label: 'Week',
            value: 'week',
            icon: <CalendarDays aria-hidden="true" />,
          },
          {
            label: 'Month',
            value: 'month',
            icon: <CalendarRange aria-hidden="true" />,
          },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>
      <div
        style={{
          padding: '16px',
          borderRadius: 'var(--frontier-radius-lg)',
          backgroundColor: 'var(--frontier-color-surface-sunken)',
          border: 'var(--frontier-border-width) solid var(--frontier-color-border-subtle)',
          fontSize: '14px',
        }}
      >
        Active timeframe view: <strong>{period}</strong>
      </div>
    </div>
  )
}

export const InteractivePeriodSelector: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Shows the interactive period selector example of the segmented control.',
      },
    },
  },
  render: () => <InteractivePeriodDemo />,
}

function DraggableDemo() {
  const [period, setPeriod] = useState('week')

  return (
    <div style={{ display: 'grid', gap: '16px', maxWidth: '520px' }}>
      <SegmentedControl value={period} onValueChange={setPeriod} aria-label="Draggable timeframe">
        {[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
          { label: 'Month', value: 'month' },
          { label: 'Year', value: 'year', disabled: true },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>
      <span
        style={{
          fontSize: '14px',
          color: 'var(--frontier-color-text-muted)',
        }}
      >
        Selected timeframe: <strong>{period}</strong>
      </span>
      <span
        style={{
          fontSize: '12px',
          color: 'var(--frontier-color-text-muted)',
        }}
      >
        Drag the selected indicator horizontally, or click an option.
      </span>
    </div>
  )
}

export const Draggable: StoryCase = {
  parameters: {
    docs: { description: { story: 'Shows the draggable example of the segmented control.' } },
  },
  render: () => <DraggableDemo />,
}

export const DifferentWidths: StoryCase = {
  parameters: {
    docs: {
      description: { story: 'Shows the different widths example of the segmented control.' },
    },
  },
  args: {
    defaultValue: 'week',
    children: items([
      {
        value: 'day',
        label: 'Day',
        icon: <Sun size={16} />,
      },
      {
        value: 'week',
        label: 'This week',
        icon: <CalendarDays size={16} />,
      },
      {
        value: 'month',
        label: 'Month',
        icon: <CalendarRange size={16} />,
      },
      {
        value: 'year',
        label: 'All year',
        icon: <Clock size={16} />,
      },
      {
        value: 'all',
        label: 'Full history',
        icon: <LayoutGrid size={16} />,
      },
    ]),
  },
}
