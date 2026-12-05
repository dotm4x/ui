'use client'

import * as library from '@rayscale/frontier'
import {
  Avatar,
  Button,
  characterPalette,
  defineCast,
  Dice,
  Input,
  Select,
  Switch,
  type TAccessory,
  type TExpression,
  ToggleGroup,
  type TShape,
} from '@rayscale/frontier'
import { type ReactElement, useId, useMemo, useState } from 'react'

import { HighlightedCode } from './highlighted-code.tsx'

import './avatar-editor.css'

// The code names what is chosen, so each choice is the name the library exports it by.
const expressions = [
  'Idle',
  'Happy',
  'Sad',
  'Mad',
  'Surprised',
  'Wink',
  'Sleepy',
  'Smug',
  'Unsure',
  'Scared',
  'Love',
  'Shy',
  'Sick',
  'Thinking',
]
const accessories = ['Cap', 'Crown', 'Sprout', 'Glasses', 'Headphones', 'Bow']
const shapes = [
  'round',
  'organic',
  'boxy',
  'capsule',
  'nub',
  'cloud',
  'droplet',
  'hexagon',
  'sun',
  'triangle',
]
const others = ['Ada', 'Grace', 'Alan', 'Linus', 'Margaret', 'Dennis']

const exported = (name: string): unknown => (library as { [key: string]: unknown })[name]

function Choice({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly (readonly [string, string])[]
  value: string
  onChange: (value: string) => void
}): ReactElement {
  return (
    <div className="avatar-editor__field">
      <span aria-hidden="true">{label}</span>
      <Select
        value={value}
        onValueChange={(next) => {
          onChange(next ?? options[0]?.[0] ?? '')
        }}
      >
        <Select.Trigger aria-label={label}>
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <Select.Content>
          <Select.List>
            {options.map(([option, name]) => (
              <Select.Item key={option} value={option}>
                {name}
              </Select.Item>
            ))}
          </Select.List>
        </Select.Content>
      </Select>
    </div>
  )
}

/** Tries a character on the spot, and writes the code for it. */
export default function AvatarEditor(): ReactElement {
  const id = useId()
  const [seed, setSeed] = useState('max')
  const [expression, setExpression] = useState('Idle')
  const [worn, setWorn] = useState<readonly string[]>([])
  const [shape, setShape] = useState('seed')
  const [color, setColor] = useState('seed')
  const [follows, setFollows] = useState(true)
  const [animated, setAnimated] = useState(true)

  const cast = useMemo(() => {
    if (shape === 'seed' && color === 'seed') {
      return undefined
    }

    const pair = characterPalette[Number(color)]

    return defineCast({
      ...(shape === 'seed' ? {} : { shapes: [exported(`${shape}Shape`) as TShape] }),
      ...(pair ? { palette: [pair] } : {}),
    })
  }, [color, shape])

  const props = {
    expression: expression === 'Idle' ? undefined : (exported(expression) as TExpression),
    accessories: worn.length === 0 ? undefined : worn.map((name) => exported(name) as TAccessory),
    animated,
    cast,
    lookAt: follows ? ('pointer' as const) : undefined,
  }

  const parts = [
    ...(shape === 'seed' ? [] : [`shapes: [${shape}Shape]`]),
    ...(color === 'seed' ? [] : [`palette: [characterPalette[${color}]!]`]),
  ]
  const imports = [
    'Avatar',
    ...(expression === 'Idle' ? [] : [expression]),
    ...worn,
    ...(color === 'seed' ? [] : ['characterPalette']),
    ...(parts.length > 0 ? ['defineCast'] : []),
    ...(shape === 'seed' ? [] : [`${shape}Shape`]),
  ]
  const attributes = [
    `seed=${JSON.stringify(seed)}`,
    ...(expression === 'Idle' ? [] : [`expression={${expression}}`]),
    ...(worn.length > 0 ? [`accessories={[${worn.join(', ')}]}`] : []),
    ...(animated ? ['animated'] : []),
    ...(follows ? ['lookAt="pointer"'] : []),
    ...(parts.length > 0 ? ['cast={cast}'] : []),
  ]
  const code = [
    `import { ${imports.join(', ')} } from '@rayscale/frontier'`,
    '',
    ...(parts.length > 0 ? [`const cast = defineCast({ ${parts.join(', ')} })`, ''] : []),
    '<Avatar size="extra-large">',
    `  <Avatar.Character ${attributes.join(' ')} />`,
    '</Avatar>',
  ].join('\n')

  return (
    <div className="avatar-editor">
      <div className="avatar-editor__stage">
        <Avatar aria-label={`Character of ${seed}`} className="avatar-editor__preview" role="img">
          <Avatar.Character {...props} seed={seed} />
        </Avatar>
        <div className="avatar-editor__others">
          {others.map((name) => (
            <Avatar key={name} size="large">
              <Avatar.Character {...props} seed={name} />
            </Avatar>
          ))}
        </div>
      </div>

      <div className="avatar-editor__controls">
        <div className="avatar-editor__field">
          <label htmlFor={id}>Name</label>
          <div className="avatar-editor__name">
            <Input
              id={id}
              value={seed}
              onChange={(event) => {
                setSeed(event.target.value)
              }}
            />
            <Button
              aria-label="Random name"
              size="icon"
              variant="outline"
              onClick={() => {
                setSeed(Math.random().toString(36).slice(2, 8))
              }}
            >
              <Dice />
            </Button>
          </div>
        </div>
        <Choice
          label="Expression"
          options={expressions.map((name) => [name, name] as const)}
          value={expression}
          onChange={setExpression}
        />
        <Choice
          label="Shape"
          options={[['seed', "The name's"], ...shapes.map((name) => [name, name] as const)]}
          value={shape}
          onChange={setShape}
        />
        <Choice
          label="Color"
          options={[
            ['seed', "The name's"],
            ...characterPalette.map((pair, index) => [String(index), pair.body] as const),
          ]}
          value={color}
          onChange={setColor}
        />
        <div className="avatar-editor__field">
          <span aria-hidden="true">Accessories</span>
          <ToggleGroup
            aria-label="Accessories"
            className="avatar-editor__accessories"
            type="multiple"
            value={[...worn]}
            onValueChange={(next) => {
              setWorn(next)
            }}
          >
            {accessories.map((name) => (
              <ToggleGroup.Item key={name} value={name}>
                {name}
              </ToggleGroup.Item>
            ))}
          </ToggleGroup>
        </div>
        <label className="avatar-editor__switch">
          <Switch
            checked={animated}
            onChange={(event) => {
              setAnimated(event.target.checked)
            }}
          />
          Animated
        </label>
        <label className="avatar-editor__switch">
          <Switch
            checked={follows}
            onChange={(event) => {
              setFollows(event.target.checked)
            }}
          />
          Looks at the pointer
        </label>
      </div>

      <div className="avatar-editor__code">
        <HighlightedCode code={code} language="tsx" />
      </div>
    </div>
  )
}
