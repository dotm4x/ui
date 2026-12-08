import type { Meta, StoryObj } from '@storybook/react-vite'
import type { CSSProperties } from 'react'

import { Check, Plus, Search, X } from '../../index.js'

const meta = {
  title: 'Foundations/Icons',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Draws the dotm4x/ui icon set on a 24-unit grid with a 2-unit stroke and round caps and joins.',
      },
    },
  },
} satisfies Meta

export default meta

type StoryCase = StoryObj<typeof meta>

const rowStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--m4x-spacing-6)',
  color: 'var(--m4x-color-text)',
}

const labelStyle: CSSProperties = {
  color: 'var(--m4x-color-text-muted)',
  fontFamily: 'var(--m4x-font-family-mono)',
  fontSize: 'var(--m4x-font-size-xs)',
}

const nameStyle: CSSProperties = {
  ...labelStyle,
  minWidth: '5rem',
}

const cellStyle: CSSProperties = {
  display: 'grid',
  justifyItems: 'center',
  gap: 'var(--m4x-spacing-2)',
  minWidth: '5rem',
}

const gridStyle: CSSProperties = {
  display: 'grid',
  gap: 'var(--m4x-spacing-6)',
}

const sizes = [16, 20, 24] as const

const iconSet = [
  { Icon: Check, name: 'check' },
  { Icon: Plus, name: 'plus' },
  { Icon: Search, name: 'search' },
  { Icon: X, name: 'x' },
]

export const icons: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Shows the set at the 16, 20, and 24 sizes.',
      },
    },
  },
  render: () => (
    <div style={gridStyle}>
      <div style={rowStyle}>
        <span style={nameStyle} />
        {sizes.map((size) => (
          <div key={size} style={cellStyle}>
            <code style={labelStyle}>{size}</code>
          </div>
        ))}
      </div>
      {iconSet.map(({ Icon, name }) => (
        <div key={name} style={rowStyle}>
          <code style={nameStyle}>{name}</code>
          {sizes.map((size) => (
            <div key={size} style={cellStyle}>
              <Icon size={size} />
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
}
