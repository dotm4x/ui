'use client'

import { Avatar } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import './contributors.css'

export interface Contributor {
  login: string
  avatar: string
  url: string
  contributions: number
}

/** Each person who has contributed: their picture from GitHub, their name, and how much. */
export function ContributorList({ people }: { people: readonly Contributor[] }): ReactElement {
  return (
    <ul className="contributors">
      {people.map(({ login, avatar, url, contributions }) => (
        <li key={login}>
          <a className="contributors__person" href={url}>
            <Avatar size="large">
              <Avatar.Image alt="" src={`${avatar}&s=96`} />
              <Avatar.Character seed={login} />
            </Avatar>
            <span className="contributors__name">{login}</span>
            <span className="contributors__count">
              {contributions} {contributions === 1 ? 'commit' : 'commits'}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
