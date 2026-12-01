import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

import { build } from 'esbuild';
import glob from 'fast-glob';

import { addDeclarations } from './esbuild-plugin-add-declarations.ts';
import { addPackageJson } from './esbuild-plugin-add-package.ts';

build({
  sourceRoot: 'src',
  entryPoints: await glob('src/cem-plugin-*/index.ts'),
  // we don't mess with the default build output, but use the temp dir
  outdir: 'dist',
  platform: 'node',
  format: 'esm',
  bundle: true,
  metafile: true,
  treeShaking: true,
  // runtime dependencies are installed by the consumer, so they stay out of the bundle
  packages: 'external',
  logLevel: 'error',
  plugins: [
    addPackageJson({
      filter: /cem-plugin-.*\/index\.ts$/,
      addReadme: true,
      dependencies: {
        'cem-plugin-generate-readmes': ['@custom-elements-manifest/to-markdown', 'web-component-analyzer'],
      },
      async readmeTemplate({ basePath }) {
        return await readFile(resolve('src', basePath, 'README.md'), 'utf-8');
      },
    }),
    addDeclarations({
      filter: /cem-plugin-.*\/index\.ts$/,
      include: ['src/typings.d.ts'],
    }),
  ],
});
