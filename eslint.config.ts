import { setTsConfigRootDir } from '@enke.dev/lint';
import { nodeLibrary } from '@enke.dev/lint/eslint/presets/node-library';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  ...nodeLibrary,
  setTsConfigRootDir(import.meta.dirname),
  {
    // node runs the sources natively, so relative imports must name the actual `.ts` file
    files: ['**/*.ts'],
    rules: {
      'import/extensions': ['error', 'ignorePackages', { ts: 'always', js: 'always' }],
    },
  },
  {
    ignores: ['dist', 'reports', 'package.d.ts'],
  },
]);
