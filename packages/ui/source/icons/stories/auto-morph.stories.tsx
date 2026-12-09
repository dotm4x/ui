import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import {
  ArrowDown,
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  Copy,
  Eye,
  EyeOff,
  Menu,
  Pause,
  Play,
  Plus,
  Search,
  UserPlus,
  UserRound,
  Volume,
  VolumeOff,
  X,
} from '../generated.js'
import { planMorph, readStrokes } from '../helpers/auto-morph.js'
import { MorphIcon } from '../primitives/morph-icon/morph-icon.js'
import type { AnimatedIconComponent } from '../types.js'

type Shape = AnimatedIconComponent

const pairs: [string, Shape, Shape][] = [
  ['Chevron down, right', ChevronDown, ChevronRight],
  ['Arrow right, down', ArrowRight, ArrowDown],
  ['Menu, close', Menu, X],
  ['Plus, check', Plus, Check],
  ['Play, pause', Play, Pause],
  ['Play, record', Play, Circle],
  ['Eye, eye off', Eye, EyeOff],
  ['Volume, muted', Volume, VolumeOff],
  ['User, add user', UserRound, UserPlus],
  ['Copy, check', Copy, Check],
  ['Search, close', Search, X],
  ['Bell, check', Bell, Check],
]

function Pair({ name, from, to }: { name: string; from: Shape; to: Shape }): ReactElement {
  const [changed, setChanged] = useState(false)
  const kind =
    from.morph && to.morph
      ? 'drawn by hand'
      : planMorph(readStrokes(from.iconNode), readStrokes(to.iconNode)).kind

  return (
    <button
      type="button"
      onClick={() => {
        setChanged(!changed)
      }}
      style={{
        display: 'grid',
        justifyItems: 'center',
        gap: 12,
        padding: 24,
        background: 'none',
        border: '1px solid var(--m4x-color-border)',
        borderRadius: 16,
        color: 'inherit',
        cursor: 'pointer',
      }}
    >
      <MorphIcon icon={changed ? to : from} size={64} />
      <span>{name}</span>
      <small>{kind}</small>
    </button>
  )
}

const meta = { title: 'Icons/Morph pairs' } satisfies Meta

export default meta

export const Pairs: StoryObj = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 11rem)', gap: 16 }}>
      {pairs.map(([name, from, to]) => (
        <Pair key={name} name={name} from={from} to={to} />
      ))}
    </div>
  ),
}
