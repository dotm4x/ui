import type { TContent } from './content.js'

/** How to add the package to an application and use it. */
export function installGuide(content: TContent, manager = 'pnpm'): string {
  const add = manager === 'npm' ? 'npm install' : `${manager} add`

  return `# Install Frontier

React and React DOM 18 or 19 are required.

\`\`\`bash
${add} @rayscale/frontier@${content.version}
\`\`\`

Import the stylesheet once, in the entry point:

\`\`\`tsx
import '@rayscale/frontier/styles.css'
\`\`\`

Import components and icons from the package:

\`\`\`tsx
import { Button, Check } from '@rayscale/frontier'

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
