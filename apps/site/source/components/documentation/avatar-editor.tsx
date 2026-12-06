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
  type Shape,
  Switch,
} from '@rayscale/frontier'
import { type ComponentProps, type ReactElement, useId, useMemo, useState } from 'react'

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
  const id = useId()
  const [seed, setSeed] = useState('max')
  const [expression, setExpression] = useState('Idle')
  const [worn, setWorn] = useState<readonly string[]>([])
  const [shape, setShape] = useState('seed')
  const [color, setColor] = useState('')
  const [follows, setFollows] = useState(true)
  const [animated, setAnimated] = useState(true)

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
      <div className="avatar-editor__stage">
        <Avatar aria-label={`Character of ${seed}`} className="avatar-editor__preview" role="img">
          <Avatar.Character {...props} seed={seed} />
        </Avatar>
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
              size="icon-large"
              variant="outline"
              onClick={() => {
                setSeed(Math.random().toString(36).slice(2, 8))
              }}
            >
              <Dice />
            </Button>
          </div>
        </div>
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
