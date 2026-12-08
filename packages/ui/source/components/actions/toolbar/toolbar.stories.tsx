import type { Meta, StoryObj } from '@storybook/react-vite'

import { DropdownMenu } from '../../overlays/dropdown-menu/dropdown-menu.js'
import { Checkbox } from '../../selection/checkbox/checkbox.js'
import { Rating } from '../../selection/rating/rating.js'
import { SegmentedControl } from '../../selection/segmented-control/segmented-control.js'
import { Select } from '../../selection/select/select.js'
import { Slider } from '../../selection/slider/slider.js'
import { Switch } from '../../selection/switch/switch.js'
import { ToggleGroup } from '../../selection/toggle-group/toggle-group.js'
import { Toggle } from '../../selection/toggle/toggle.js'

import { Toolbar } from './toolbar.js'

const meta = {
  title: 'Components/Toolbar',
  component: Toolbar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A row, or a column, of controls that work on the same thing. It is one stop for Tab, and the arrow keys move between its items.',
      },
    },
  },
  args: { 'aria-label': 'Formatting' },
} satisfies Meta<typeof Toolbar>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  render: (args) => (
    <Toolbar {...args}>
      <ToggleGroup aria-label="Style" size="small" type="multiple">
        <ToggleGroup.Item value="bold">Bold</ToggleGroup.Item>
        <ToggleGroup.Item value="italic">Italic</ToggleGroup.Item>
      </ToggleGroup>
      <Toolbar.Separator />
      <Select defaultValue="14">
        <Toolbar.Button render={<Select.Trigger aria-label="Font size" />}>
          <Select.Value />
          <Select.Icon />
        </Toolbar.Button>
        <Select.Content>
          <Select.Item value="12">12</Select.Item>
          <Select.Item value="14">14</Select.Item>
          <Select.Item value="18">18</Select.Item>
        </Select.Content>
      </Select>
      <Toolbar.Button render={<Toggle size="small" variant="outline" />}>Pin</Toolbar.Button>
      <Toolbar.Separator />
      <DropdownMenu>
        <DropdownMenu.Trigger>
          <Toolbar.Button>More</Toolbar.Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Print</DropdownMenu.Item>
          <DropdownMenu.Item>Export</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    </Toolbar>
  ),
}

export const SelectionControls: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'A checkbox and a switch go in `Input`. Controls that use the arrow keys go in `Widget`.',
      },
    },
  },
  render: (args) => (
    <Toolbar {...args} aria-label="View">
      <Toolbar.Input render={<Checkbox label="Grid" />} />
      <Toolbar.Input render={<Switch label="Preview" />} />
      <Toolbar.Separator />
      <Toolbar.Widget>
        <SegmentedControl aria-label="Zoom" defaultValue="fit" size="small">
          {[
            { label: 'Fit', value: 'fit' },
            { label: 'Full', value: 'full' },
          ].map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>
      </Toolbar.Widget>
      <Toolbar.Separator />
      <Toolbar.Widget style={{ inlineSize: '8rem' }}>
        <Slider aria-label="Opacity" defaultValue={60} />
      </Toolbar.Widget>
      <Toolbar.Widget>
        <Rating aria-label="Rating" defaultValue={3} />
      </Toolbar.Widget>
    </Toolbar>
  ),
}

export const Vertical: StoryCase = {
  render: (args) => (
    <Toolbar {...args} aria-label="Drawing" orientation="vertical">
      <Toolbar.Button>Select</Toolbar.Button>
      <Toolbar.Button>Draw</Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Button>Erase</Toolbar.Button>
    </Toolbar>
  ),
}

export const Disabled: StoryCase = {
  args: { disabled: true },
  render: (args) => (
    <Toolbar {...args}>
      <Toolbar.Button>Undo</Toolbar.Button>
      <Toolbar.Button render={<Toggle size="small" />}>Bold</Toolbar.Button>
    </Toolbar>
  ),
}
