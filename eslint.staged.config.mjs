// The lint of the pre-commit hook: the same rules without the slow ones, which load the whole
// TypeScript program or follow every import. CI runs every rule.
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

import config from './eslint.config.mjs'

export default defineConfig(...config, {
  files: ['**/*.{ts,tsx,mts,cts}'],
  extends: [tseslint.configs.disableTypeChecked],
  rules: {
    // Not marked as type aware, but its `types` filters need type information.
    '@typescript-eslint/naming-convention': 'off',
    'import-x/no-cycle': 'off',
  },
})
