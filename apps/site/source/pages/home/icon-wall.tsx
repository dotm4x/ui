'use client'

import * as frontier from '@rayscale/frontier'
import {
  Button,
  iconMetadata,
  type TAnimatedIconComponent,
  useIconAnimation,
} from '@rayscale/frontier'
import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.js'

const names = [
  'bell',
  'trash',
  'download',
  'upload',
  'copy',
  'check',
  'search',
  'settings',
  'mail',
  'eye',
  'play',
  'pause',
  'volume',
  'mic',
  'star',
  'home',
  'shopping-cart',
  'truck',
  'lightbulb',
  'moon',
  'sun',
  'clock',
  'map-pin',
  'paperclip',
  'folder-open',
  'code',
  'sparkles',
  'repeat',
]

const wall = names.flatMap((name) => {
  const entry = iconMetadata.find((icon) => icon.name === name)

  return entry
    ? [{ name, Icon: frontier[entry.component as keyof typeof frontier] as TAnimatedIconComponent }]
    : []
})

export function IconWall(): ReactElement {
  const all = useIconAnimation()

  return (
    <div className="icon-wall">
      <ul className="icon-wall__grid">
        {wall.map(({ name, Icon }) => (
          <li key={name}>
            <a
              aria-label={name}
              className="icon-wall__icon"
              href={sitePath(`/documentation/icons/${name}`)}
            >
              <Icon controls={all} size={28} />
            </a>
          </li>
        ))}
      </ul>
      <div className="icon-wall__actions">
        <Button
          onClick={() => {
            all.play().catch(() => undefined)
          }}
        >
          Play all
        </Button>
        <Button asChild variant="outline">
          <a href={sitePath('/documentation/icons')}>See all {iconMetadata.length} icons</a>
        </Button>
      </div>
    </div>
  )
}
