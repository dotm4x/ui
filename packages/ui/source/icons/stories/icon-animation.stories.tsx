import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { Button } from '../../components/actions/button/index.js'
import * as icons from '../generated.js'
import { type AnimatedIconComponent, iconMetadata, MorphIcon, useIconAnimation } from '../index.js'

const {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  Menu,
  Minus,
  Pause,
  Play,
  Plus,
  Stop,
  X,
} = icons

const animated = iconMetadata.map(({ component }): [string, AnimatedIconComponent] => [
  component,
  icons[component as keyof typeof icons],
])

const pairs: [AnimatedIconComponent, AnimatedIconComponent][] = [
  [Play, X],
  [Menu, X],
  [Play, Pause],
  [Copy, Check],
  [Eye, EyeOff],
  [Plus, X],
  [Minus, Plus],
  [Play, Stop],
  [ArrowUp, ArrowDown],
  [ArrowDown, ArrowRight],
  [ChevronDown, ChevronRight],
]

const row = { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' } as const

const meta = {
  title: 'Foundations/Icon animation',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Icons with an animation of their own, played by their control or from code, and icons that turn into one another.',
      },
    },
  },
} satisfies Meta

export default meta

type StoryCase = StoryObj<typeof meta>

export const InControls: StoryCase = {
  parameters: {
    docs: { description: { story: 'Hover, focus, or press a button to play its icon.' } },
  },
  render: () => (
    <div style={{ ...row, maxInlineSize: '56rem' }}>
      {animated.map(([name, Icon]) => (
        <Button key={name} variant="outline">
          <Icon />
          {name}
        </Button>
      ))}
    </div>
  ),
}

function Player({ icon: Icon, name }: { icon: AnimatedIconComponent; name: string }): ReactElement {
  const controls = useIconAnimation()

  return (
    <Button
      aria-label={`Play ${name}`}
      size="icon"
      variant="ghost"
      // A pointer elsewhere plays it too: nothing here depends on the button that holds the icon.
      onClick={() => {
        controls.play().catch(() => undefined)
      }}
    >
      <Icon controls={controls} size={28} />
    </Button>
  )
}

function Everything(): ReactElement {
  const controls = useIconAnimation()

  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'center' }}>
      <div style={{ ...row, maxInlineSize: '48rem' }}>
        {animated.map(([name, Icon]) => (
          <Icon key={name} controls={controls} size={32} />
        ))}
      </div>
      <Button
        onClick={() => {
          controls.play().catch(() => undefined)
        }}
      >
        Play all
      </Button>
      <div style={{ ...row, maxInlineSize: '48rem' }}>
        {animated.map(([name, Icon]) => (
          <Player key={name} icon={Icon} name={name} />
        ))}
      </div>
    </div>
  )
}

export const FromCode: StoryCase = {
  parameters: {
    docs: { description: { story: 'One set of controls plays any number of icons.' } },
  },
  render: () => <Everything />,
}

function Toggle({ pair }: { pair: [AnimatedIconComponent, AnimatedIconComponent] }): ReactElement {
  const [on, setOn] = useState(false)
  const [from, to] = pair

  return (
    <Button
      aria-label={`${from.displayName ?? ''} and ${to.displayName ?? ''}`}
      aria-pressed={on}
      size="icon"
      variant="outline"
      onClick={() => {
        setOn(!on)
      }}
    >
      <MorphIcon icon={on ? to : from} />
    </Button>
  )
}

export const Morph: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Press a button: the icon turns into the next one, and back again.',
      },
    },
  },
  render: () => (
    <div style={row}>
      {pairs.map((pair) => (
        <Toggle key={`${pair[0].displayName ?? ''}-${pair[1].displayName ?? ''}`} pair={pair} />
      ))}
    </div>
  ),
}
