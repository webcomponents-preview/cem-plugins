import { setTsConfigRootDir } from '@enke.dev/lint';
import { nodeLibrary } from '@enke.dev/lint/eslint/presets/node-library';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  ...nodeLibrary,
  setTsConfigRootDir(import.meta.dirname),
  {
    ignores: ['dist', 'reports', 'package.d.ts'],
  },
]);
