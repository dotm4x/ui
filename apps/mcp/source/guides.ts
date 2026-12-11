import type { Content } from './content.js'

/** How to add the package to an application and use it. */
export function installGuide(content: Content, manager = 'pnpm'): string {
  const add = manager === 'npm' ? 'npm install' : `${manager} add`

  return `# Install dotm4x/ui

React and React DOM 19 are required.

\`\`\`bash
${add} @dotm4x/ui@${content.version}
\`\`\`

Import the stylesheet once, in the entry point:

\`\`\`tsx
import '@dotm4x/ui/styles.css'
\`\`\`

Import components and icons from the package:

\`\`\`tsx
import { Button, Check } from '@dotm4x/ui'

export function Save() {
  return (
    <Button>
      <Check /> Save
    </Button>
  )
}
\`\`\`

## Modes and themes

The default mode is light; set \`data-mode="dark"\` on the root for dark. For a theme of your own,
import its stylesheet after the one of the package and set \`data-theme\` on the same element:

\`\`\`html
<html data-theme="acme" data-mode="dark"></html>
\`\`\`

## Next

Use \`list_components\`, \`get_component\`, and \`get_demo\` to build the interface, \`create_theme\` for
a theme, and \`get_review_checklist\` before calling it done.
`
}

const checklist: { [area: string]: { guideline: string; items: string[] } } = {
  accessibility: {
    guideline: 'foundations/accessibility',
    items: [
      'Every enabled control is reachable and operable with the keyboard, and nothing depends on hover.',
      'Every control has a name that includes its visible text; icon-only controls name their action.',
      'Status, selection, and disabled states are understood without color.',
      'Focus is always visible, and every drag has a keyboard way to the same result.',
      'Landmarks mark real page areas only, with distinct names when repeated.',
    ],
  },
  forms: {
    guideline: 'patterns/forms',
    items: [
      'Each error is explained next to its field, and long forms summarize them at the start.',
      'A required field says "required"; an asterisk alone is not enough.',
      'While submitting, the button keeps its label and shows it is busy.',
      'A failed submission keeps what the person typed.',
      'Read-only fields stay focusable; disabled ones are explained where it matters.',
    ],
  },
  writing: {
    guideline: 'content/writing',
    items: [
      'Labels are short nouns, not sentences.',
      'Actions start with a verb and name the result: "Save changes", not "Submit".',
      'Text is in sentence case, without all capitals.',
    ],
  },
  layout: {
    guideline: 'foundations/layout',
    items: [
      'Everything is arranged with Stack, Inline, Grid, Center, Split, Spacer, and Container, not with a div styled with flex or grid.',
      'The parent spaces its children with gap; nothing brings an outer margin of its own.',
      'It reads well at a phone width first, and a wide screen only adds columns and space.',
      'Text is Heading, Paragraph, and Text, with one level 1 and no skipped levels.',
    ],
  },
  components: {
    guideline: 'principles/restraint',
    items: [
      'Every job a component of the library does is done with it, not with its native element or a copy of it.',
      'Where nothing fits, the closest component was tried first and the gap was said, not hidden in a wrapper.',
      'No internal class of a component is selected, and no fixed color, size, or radius is written.',
      'The same interaction looks and behaves the same wherever it appears.',
    ],
  },
  theming: {
    guideline: 'foundations/themes',
    items: [
      'Colors, spacing, radius, and motion come from tokens, never from fixed values.',
      'Both light and dark were reviewed.',
      'A theme changes how things look, never what they do. Run check_theme on its stylesheet.',
    ],
  },
  motion: {
    guideline: 'foundations/motion',
    items: [
      'Every movement confirms input, explains a change, reveals something, or shows progress.',
      'Reduced motion is honored, and the information the movement carried is still there.',
    ],
  },
}

export const checklistAreas = Object.keys(checklist)

export function reviewChecklist(area?: string): string {
  return Object.entries(checklist)
    .filter(([name]) => !area || name === area)
    .map(
      ([name, { guideline, items }]) =>
        `## ${name}\n${items.map((item) => `- [ ] ${item}`).join('\n')}\nMore: get_guideline "${guideline}"`,
    )
    .join('\n\n')
}
