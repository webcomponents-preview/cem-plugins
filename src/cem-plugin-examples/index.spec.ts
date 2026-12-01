import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { before, describe, it } from 'node:test';

import { create, ts } from '@custom-elements-manifest/analyzer/index.js';
import { litPlugin } from '@custom-elements-manifest/analyzer/src/features/framework-plugins/lit/lit.js';
import type { SourceFile } from 'typescript';

import { customElementExamplesPlugin } from './index.ts';

describe('cem-plugin-examples', () => {
  let source: SourceFile;

  before(async () => {
    const path = join(import.meta.dirname, '../fixtures/button.component.ts');
    const content = await readFile(resolve(path), 'utf-8');
    source = ts.createSourceFile(path, content, ts.ScriptTarget.ES2015, true);
  });

  it('should read examples from annotation', () => {
    const manifest = create({
      modules: [source],
      plugins: [...litPlugin(), customElementExamplesPlugin()],
      context: { dev: false },
    });

    assert.match(manifest.modules[0].declarations[0].examples[0], /^# Example 1/);
  });

  it('should read examples from markdown', () => {
    const manifest = create({
      modules: [source],
      plugins: [...litPlugin(), customElementExamplesPlugin()],
      context: { dev: false },
    });

    assert.match(manifest.modules[0].declarations[0].examples[1], /^# Example 2/);
  });
});
