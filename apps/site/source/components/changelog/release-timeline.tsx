'use client'

import { Badge, Timeline } from '@rayscale/frontier'
import type { ReactElement, ReactNode } from 'react'

import type { ChangeKind } from './parse-changelog.ts'

import './changelog.css'

export interface Release {
  version: string
  groups: { kind: ChangeKind; content: ReactNode }[]
  /** The day it came out, as `YYYY-MM-DD`. */
  date?: string | undefined
}

// In UTC, so the server and the reader write the same day.
const day = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' })

const tones = { Breaking: 'danger', New: 'success', Fixed: 'secondary' } as const

/** One stop for each version, the newest first. */
export function ReleaseTimeline({ releases }: { releases: Release[] }): ReactElement {
  return (
    <Timeline aria-label="Releases" className="changelog">
      {releases.map(({ version, date, groups }, index) => (
        <Timeline.Item key={version} variant={index === 0 ? 'info' : 'neutral'}>
          <Timeline.Indicator />
          {date && (
            <Timeline.Time className="changelog__date" dateTime={date}>
              {day.format(new Date(date))}
            </Timeline.Time>
          )}
          <Timeline.Content>
            <div className="changelog__heading">
              <Timeline.Title as="h3" id={`v${version.replaceAll('.', '-')}`}>
                {version}
              </Timeline.Title>
              {index === 0 && <Badge variant="info">Latest</Badge>}
            </div>
            {groups.map(({ kind, content }) => (
              <section key={kind} className="changelog__group">
                <Badge variant={tones[kind]}>{kind}</Badge>
                {content}
              </section>
            ))}
          </Timeline.Content>
        </Timeline.Item>
      ))}
    </Timeline>
  )
}
