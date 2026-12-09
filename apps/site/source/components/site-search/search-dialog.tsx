'use client'

import { Command, type IconComponent, iconMetadata, Shortcut } from '@dotm4x/ui'
import * as iconSet from '@dotm4x/ui/icons'
import { useRouter } from 'next/navigation'
import { type ReactElement, type ReactNode, useEffect, useMemo, useState } from 'react'

import { renderSidebarIcon } from '#/documentation/icons.tsx'
import type { SearchGroup } from '#/documentation/search-entries.ts'
import { sitePath } from '#/site-path.ts'

import './site-search.css'

/** The palette itself. It brings every icon, so it is loaded when someone first searches. */
export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}): ReactElement {
  const router = useRouter()
  const [groups, setGroups] = useState<SearchGroup[]>([])

  useEffect(() => {
    // Without the file, the icons can still be found.
    void fetch(sitePath('/search.json'))
      .then((response) => response.json() as Promise<SearchGroup[]>)
      .then(setGroups)
      .catch(() => undefined)
  }, [])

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

      const Icon = (iconSet as unknown as { [key: string]: IconComponent | undefined })[name ?? '']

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
          onOpenChange(false)
          router.push(entry.href)
        },
      })),
    }))
  }, [groups, onOpenChange, router])

  return (
    <Command.Dialog
      items={items}
      label="Search"
      // The icons alone are over a thousand rows, too many to render at once.
      limit={50}
      // The button in the header listens for it, since it is there before this is.
      shortcut={null}
      open={open}
      onOpenChange={onOpenChange}
    >
      <Command.Input placeholder="Search components, guides, and icons" />
      <Command.List />
      <Command.Empty>Nothing matches. Try a shorter word.</Command.Empty>
      <Command.Footer>
        Go to page <Shortcut>↵</Shortcut>
      </Command.Footer>
    </Command.Dialog>
  )
}
