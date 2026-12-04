import { describe, expect, it } from 'vitest'

import generated from '../source/content.generated.json'
import { installGuide, reviewChecklist } from '../source/guides.js'
import { checkTheme, createTheme, getTheme, listThemes } from '../source/themes.js'

const { tokens } = generated
const site = 'http://site'

describe('theme tools', () => {
  it('gives every catalogue theme without problems', () => {
    for (const { name } of listThemes()) {
      expect([name, getTheme(name, tokens, site)?.problems]).toEqual([name, []])
    }
  })

  it('builds a theme that passes, even for a light accent, with a preview link', () => {
    const made = createTheme(
      { name: 'Acme Co', accent: '#facc15', font: 'lora', corners: 'large' },
      tokens,
      site,
    )

    expect(made.css).toContain("[data-theme='acme-co']")
    expect(made.css).toContain("'Lora', serif")
    expect(made.preview).toMatch(/^http:\/\/site\/themes\/editor#theme=./)
    expect(made.problems.filter((problem) => problem.includes('on-primary'))).toEqual([])
  })

  it('says what is wrong with a stylesheet, and rejects choices it does not know', () => {
    expect(checkTheme("[data-theme='x'] { --frontier-color-primary: #2563eb; }", tokens)).toContain(
      '--frontier-color-primary is not declared for the dark mode.',
    )
    expect(() => createTheme({ name: 'x', accent: 'red;}' }, tokens, site)).toThrow('hex color')
    expect(() => createTheme({ name: 'x', font: 'No Such Font' }, tokens, site)).toThrow('No font')
  })
})

describe('guides', () => {
  it('installs the version the content describes, and lists what to review', () => {
    expect(installGuide(generated, 'npm')).toContain(
      `npm install @rayscale/frontier@${generated.version}`,
    )
    expect(reviewChecklist('forms')).toContain('patterns/forms')
    expect(reviewChecklist()).toContain('## accessibility')
  })
})
