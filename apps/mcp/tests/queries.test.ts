import { describe, expect, it } from 'vitest'

import generated from '../source/content.generated.json'
import type { TContent } from '../source/content.js'
import { findComponent, findIcons, getGuideline, searchDocs } from '../source/queries.js'

const content = generated satisfies TContent

describe('the content index', () => {
  it('holds the guidelines, the components with their demos, and the icons', () => {
    expect(getGuideline(content, 'foundations/themes')).toContain('# Themes')
    expect(findComponent(content, 'BottomNavigation')?.demos.default).toContain('BottomNavigation')
    expect(content.icons.length).toBeGreaterThan(0)
  })

  it('searches, putting what is named first', () => {
    expect(searchDocs(content, 'combobox')[0]).toMatchObject({ kind: 'component', id: 'combobox' })
    expect(searchDocs(content, 'zzzz nothing')).toEqual([])
  })

  it('finds icons by name with how to import them', () => {
    expect(findIcons(content, 'search')[0]?.import).toContain("from '@rayscale/frontier'")
  })
})
