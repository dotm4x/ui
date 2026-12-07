'use client'

import { Avatar, Badge, Bell, Button, Input, Plus, Progress, Search } from '@rayscale/frontier'
import type { ReactElement } from 'react'

import { Panel } from './parts.tsx'

const sections = ['Projects', 'Deployments', 'Logs', 'Analytics', 'Domains', 'Integrations']

const usage = [
  ['Requests', '5.6K of 1M', 12],
  ['Bandwidth', '20.7 MB of 10 GB', 6],
  ['Build minutes', '4,210 of 6,000', 70],
] as const

const projects = [
  ['atlas-web', 'atlas.example.com', 'fix: keep the menu open', 'Ready', 'AT'],
  ['ledger-api', 'api.ledger.example.com', 'feat: export invoices', 'Building', 'LA'],
  ['harbor-docs', 'docs.harbor.example.com', 'docs: add the guide', 'Ready', 'HD'],
  ['sprout-shop', 'No production deployment', 'chore: bump packages', 'Failed', 'SS'],
] as const

export function Projects(): ReactElement {
  return (
    <div className="screen screen-app">
      <nav aria-label="Example sections" className="screen-side">
        <strong>Acme team</strong>
        {sections.map((section, index) => (
          <span key={section} data-active={index === 0}>
            {section}
          </span>
        ))}
      </nav>
      <div className="screen-main">
        <div className="screen-bar">
          <Input
            aria-label="Search projects"
            leadingIcon={<Search />}
            placeholder="Search projects"
          />
          <Button size="small">
            <Plus />
            New project
          </Button>
        </div>
        <div className="screen-split">
          <div className="screen-stack">
            <strong>Usage</strong>
            <Panel>
              <span className="screen-muted">Last 30 days</span>
              {usage.map(([label, amount, percent]) => (
                <div key={label} className="screen-stack">
                  <div className="screen-bar">
                    <span>{label}</span>
                    <small className="screen-muted">{amount}</small>
                  </div>
                  <Progress aria-label={label} value={percent} />
                </div>
              ))}
            </Panel>
            <strong>Alerts</strong>
            <Panel className="screen-empty">
              <Bell />
              <span className="screen-muted">Get told when errors spike across your projects.</span>
              <Button size="small" variant="outline">
                Turn on alerts
              </Button>
            </Panel>
          </div>
          <div className="screen-stack">
            <strong>Projects</strong>
            {projects.map(([name, domain, commit, state, initials]) => (
              <Panel key={name}>
                <div className="screen-bar">
                  <div className="screen-row">
                    <Avatar>
                      <Avatar.Fallback>{initials}</Avatar.Fallback>
                    </Avatar>
                    <div>
                      <strong>{name}</strong>
                      <div className="screen-muted">{domain}</div>
                    </div>
                  </div>
                  <Badge variant={state === 'Failed' ? 'danger' : 'secondary'}>{state}</Badge>
                </div>
                <small className="screen-muted">{commit}</small>
              </Panel>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
