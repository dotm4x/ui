'use client'

import * as library from '@rayscale/frontier'
import {
  type Accessory,
  Avatar,
  Button,
  ChoicePicker,
  ColorPicker,
  defineCast,
  Dice,
  type Expression,
  Input,
  RotateCcw,
  type Shape,
  Switch,
  Tabs,
  Tooltip,
  TooltipGroup,
} from '@rayscale/frontier'
import { type ComponentProps, type ReactElement, useEffect, useMemo, useState } from 'react'

import { randomName } from './avatar-names.ts'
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
  'Laughing',
  'Crying',
  'Sleeping',
  'Starstruck',
  'Bored',
  'Dizzy',
  'Confused',
]
// One of each place can be worn, so each place is its own choice.
const places = [
  ['Head', ['Beanie', 'Crown', 'Sprout', 'Bow', 'Antennae', 'Halo', 'Flower', 'Horns']],
  ['Face', ['Glasses', 'Sunglasses', 'Mask']],
  ['Ears', ['Headphones']],
] as const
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

const exported = (name: string): unknown => (library as { [key: string]: unknown })[name]

/** A small character that shows what an option does. */
function Face(props: ComponentProps<typeof Avatar.Character>): ReactElement {
  return (
    <Avatar className="avatar-editor__choice">
      <Avatar.Character {...props} />
    </Avatar>
  )
}

/** Tries a character on the spot, and writes the code for it. */
export default function AvatarEditor(): ReactElement {
  const [seed, setSeed] = useState('')
  const [expression, setExpression] = useState('Idle')
  const [worn, setWorn] = useState<readonly string[]>([])
  const [shape, setShape] = useState('seed')
  const [color, setColor] = useState('')
  const [follows, setFollows] = useState(true)
  const [animated, setAnimated] = useState(true)

  // Drawn after the page loads: the page is built ahead of time, and would not match otherwise.
  useEffect(() => {
    setSeed(randomName(''))
  }, [])

  // The name stays: this takes off what was customized.
  const reset = (): void => {
    setExpression('Idle')
    setWorn([])
    setShape('seed')
    setColor('')
    setFollows(true)
    setAnimated(true)
  }

  const cast = useMemo(() => {
    if (shape === 'seed' && color === '') {
      return undefined
    }

    return defineCast({
      ...(shape === 'seed' ? {} : { shapes: [exported(`${shape}Shape`) as Shape] }),
      ...(color === '' ? {} : { colors: () => ({ body: color }) }),
    })
  }, [color, shape])

  const props = {
    expression: expression === 'Idle' ? undefined : (exported(expression) as Expression),
    accessories: worn.length === 0 ? undefined : worn.map((name) => exported(name) as Accessory),
    animated,
    cast,
    lookAt: follows ? ('pointer' as const) : undefined,
  }

  const parts = [
    ...(shape === 'seed' ? [] : [`shapes: [${shape}Shape]`]),
    ...(color === '' ? [] : [`colors: () => ({ body: '${color}' })`]),
  ]
  const imports = [
    'Avatar',
    ...(expression === 'Idle' ? [] : [expression]),
    ...worn,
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
      <Tabs className="avatar-editor__stage" defaultValue="preview">
        <div className="avatar-editor__bar">
          <Tabs.List aria-label="View">
            <Tabs.Trigger value="preview">Preview</Tabs.Trigger>
            <Tabs.Trigger value="code">Code</Tabs.Trigger>
          </Tabs.List>
          <TooltipGroup>
            <div className="avatar-editor__tools">
              <Tooltip content="Random name">
                <Button
                  aria-label="Random name"
                  size="icon"
                  variant="outline"
                  onClick={() => {
                    setSeed(randomName(seed))
                  }}
                >
                  <Dice />
                </Button>
              </Tooltip>
              <Tooltip content="Reset the character">
                <Button aria-label="Reset" size="icon" variant="outline" onClick={reset}>
                  <RotateCcw />
                </Button>
              </Tooltip>
            </div>
          </TooltipGroup>
        </div>
        <Tabs.Content value="preview">
          <div className="avatar-editor__pane">
            <Avatar
              aria-label={`Character of ${seed}`}
              className="avatar-editor__preview"
              role="img"
            >
              <Avatar.Character {...props} seed={seed} />
            </Avatar>
            <div className="avatar-editor__name">
              <Input
                aria-label="Name"
                value={seed}
                onChange={(event) => {
                  setSeed(event.target.value)
                }}
              />
            </div>
          </div>
        </Tabs.Content>
        <Tabs.Content value="code">
          <div className="avatar-editor__pane avatar-editor__code">
            <HighlightedCode code={code} language="tsx" />
          </div>
        </Tabs.Content>
      </Tabs>

      <div className="avatar-editor__controls">
        <ChoicePicker label="Expression" value={expression} onValueChange={setExpression}>
          {expressions.map((name) => (
            <ChoicePicker.Option
              key={name}
              preview={
                <Face
                  cast={cast}
                  expression={name === 'Idle' ? undefined : (exported(name) as Expression)}
                  seed={seed}
                />
              }
              value={name}
            >
              {name}
            </ChoicePicker.Option>
          ))}
        </ChoicePicker>
        <ChoicePicker label="Shape" value={shape} onValueChange={setShape}>
          <ChoicePicker.Option preview={<Face seed={seed} />} value="seed">
            The name's
          </ChoicePicker.Option>
          {shapes.map((name) => (
            <ChoicePicker.Option
              key={name}
              preview={
                <Face
                  cast={defineCast({ shapes: [exported(`${name}Shape`) as Shape] })}
                  seed={seed}
                />
              }
              value={name}
            >
              {name}
            </ChoicePicker.Option>
          ))}
        </ChoicePicker>
        <div className="avatar-editor__field">
          <ColorPicker
            label="Color"
            placeholder="The name's"
            value={color}
            onValueChange={setColor}
          />
          {color !== '' && (
            <Button
              size="small"
              variant="ghost"
              onClick={() => {
                setColor('')
              }}
            >
              Use the name's color
            </Button>
          )}
        </div>
        <ChoicePicker
          description="One for each place. Press again to take it off."
          label="Accessories"
          placeholder="None"
          type="multiple"
          value={worn}
          onValueChange={setWorn}
        >
          {places.map(([place, names]) => (
            <ChoicePicker.Group key={place} label={place}>
              {names.map((name) => (
                <ChoicePicker.Option
                  key={name}
                  preview={
                    <Face
                      accessories={[exported(name) as Accessory]}
                      cast={cast}
                      expression={props.expression}
                      seed={seed}
                    />
                  }
                  value={name}
                >
                  {name}
                </ChoicePicker.Option>
              ))}
            </ChoicePicker.Group>
          ))}
        </ChoicePicker>
      </div>

      <div className="avatar-editor__switches">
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
    </div>
  )
}
