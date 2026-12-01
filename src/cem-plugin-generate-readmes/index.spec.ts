import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { afterEach, before, describe, it } from 'node:test';

import { create, ts } from '@custom-elements-manifest/analyzer/index.js';
import { litPlugin } from '@custom-elements-manifest/analyzer/src/features/framework-plugins/lit/lit.js';
import type { SourceFile } from 'typescript';

import { customElementGenerateReadmesPlugin } from './index.ts';

describe('cem-plugin-generate-readmes', () => {
  const target = join(import.meta.dirname, '.README.md');
  let source: SourceFile;

  before(async () => {
    const path = join(import.meta.dirname, '../fixtures/button.component.ts');
    const content = await readFile(resolve(path), 'utf-8');
    source = ts.createSourceFile(path, content, ts.ScriptTarget.ES2015, true);
  });

  afterEach(async () => existsSync(target) && (await rm(target)));

  const transformers = [
    { transformer: 'cem', name: '@custom-elements-manifest/analyzer' },
    { transformer: 'wca', name: 'web-component-analyzer' },
  ] as const;

  transformers.forEach(({ transformer, name }) =>
    describe(`using ${name}`, () => {
      it('should render', () => {
        const manifest = create({
          modules: [source],
          plugins: [...litPlugin(), customElementGenerateReadmesPlugin({ transformer, outputPath: () => target })],
          context: { dev: false },
        });

        assert.ok(manifest);
        assert.ok(existsSync(target));
      });

      it('should not use carriage returns', async () => {
        await writeFile(target, '# Test\r\n\r\n<!-- Auto Generated Below -->\r\n\r\n');
        create({
          modules: [source],
          plugins: [...litPlugin(), customElementGenerateReadmesPlugin({ transformer, outputPath: () => target })],
          context: { dev: false },
        });

        const readme = await readFile(target, 'utf-8');
        assert.ok(!readme.includes('\r'));
      });

      it('should add markdown to existing readmes', async () => {
        await writeFile(target, '# Test\n\n<!-- Auto Generated Below -->\n\n');
        create({
          modules: [source],
          plugins: [...litPlugin(), customElementGenerateReadmesPlugin({ transformer, outputPath: () => target })],
          context: { dev: false },
        });

        const readme = await readFile(target, 'utf-8');
        assert.ok(readme.includes('# Test\n\n<!-- Auto Generated Below -->'));
      });

      it('should replace markdown if comment is missing', async () => {
        await writeFile(target, '# Test\n\n');
        create({
          modules: [source],
          plugins: [...litPlugin(), customElementGenerateReadmesPlugin({ transformer, outputPath: () => target })],
          context: { dev: false },
        });

        const readme = await readFile(target, 'utf-8');
        assert.ok(!readme.includes('# Test\n\n<!-- Auto Generated Below -->'));
      });
    })
  );
});
