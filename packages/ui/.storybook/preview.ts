import type { Decorator, Preview } from '@storybook/react-vite'
import { createElement } from 'react'

import { LocaleProvider } from '../source/components/content/locale-provider/index.js'

import '../source/styles/index.css'
import './preview.css'

const withMode: Decorator = (story, context) => {
  document.documentElement.dataset.mode = context.globals.mode === 'dark' ? 'dark' : 'light'

  return story()
}

const locales = [
  ['en', 'English'],
  ['es', 'Español'],
  ['pt-BR', 'Português'],
  ['fr', 'Français'],
  ['de', 'Deutsch'],
  ['it', 'Italiano'],
  ['ru', 'Русский'],
  ['ja', '日本語'],
  ['ko', '한국어'],
  ['zh-CN', '中文'],
  ['ar', 'العربية (RTL)'],
] as const

// The outermost provider also turns the document, so popups follow.
const withLocale: Decorator = (story, context) =>
  createElement(LocaleProvider, { locale: String(context.globals.locale) }, story())

const preview: Preview = {
  globalTypes: {
    locale: {
      description: 'Language and reading direction',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        items: locales.map(([value, title]) => ({ value, title })),
        dynamicTitle: true,
      },
    },
    mode: {
      description: 'Color mode',
      toolbar: {
        title: 'Mode',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },

  initialGlobals: {
    locale: 'en',
    mode: 'light',
  },

  decorators: [withLocale, withMode],

  parameters: {
    // The page background follows the mode; disable Storybook's separate control.
    backgrounds: {
      disable: true,
    },
    a11y: {
      test: 'error',
    },
  },
}

export default preview
