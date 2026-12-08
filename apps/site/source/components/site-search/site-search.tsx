'use client'

import * as library from '@dotm4x/ui'
import { Button, Command, type IconComponent, iconMetadata, Search, Shortcut } from '@dotm4x/ui'
import { useRouter } from 'next/navigation'
import { type ReactElement, type ReactNode, useMemo, useState } from 'react'

import { renderSidebarIcon } from '#/documentation/icons.tsx'
import type { SearchGroup } from '#/documentation/search-entries.ts'

import './site-search.css'

/** Finds any page or icon: a button in the header, and `⌘K` or `Ctrl K` from anywhere. */
export function SiteSearch({ groups }: { groups: readonly SearchGroup[] }): ReactElement {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const items = useMemo(() => {
    const icons: SearchGroup = {
      label: 'Icons',
      items: iconMetadata.map((icon) => ({
        // Each icon is shown as itself.
        icon: icon.component,
        label: icon.component,
        href: `/documentation/icons/${icon.name}`,
        description: icon.description,
      })),
    }

    const render = (group: string, name: string | undefined): ReactNode => {
      if (group !== 'Icons') {
        return renderSidebarIcon(name)
      }

      const Icon = (library as unknown as { [key: string]: IconComponent | undefined })[name ?? '']

      return Icon ? <Icon aria-hidden="true" /> : undefined
    }

    return [...groups, icons].map((group) => ({
      label: group.label,
      items: group.items.map((entry) => ({
        value: entry.href,
        label: entry.label,
        // One line each: what a description says still finds the page.
        keywords: [...(entry.keywords ?? []), entry.description ?? ''],
        icon: render(group.label, entry.icon),
        onSelect: () => {
          setOpen(false)
          router.push(entry.href)
        },
      })),
    }))
  }, [groups, router])

  return (
    <>
      <Button
        aria-label="Search the documentation"
        className="site-search"
        size="small"
        variant="outline"
        onClick={() => {
          setOpen(true)
        }}
      >
        <Search />
        <span className="site-search__text">Search</span>
      </Button>
      <Command.Dialog
        items={items}
        label="Search"
        // The icons alone are over a thousand rows, too many to render at once.
        limit={50}
        open={open}
        onOpenChange={setOpen}
      >
        <Command.Input placeholder="Search components, guides, and icons" />
        <Command.List />
        <Command.Empty>Nothing matches. Try a shorter word.</Command.Empty>
        <Command.Footer>
          Go to page <Shortcut>↵</Shortcut>
        </Command.Footer>
      </Command.Dialog>
    </>
  )
}
