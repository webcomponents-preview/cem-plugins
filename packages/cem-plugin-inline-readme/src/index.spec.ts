import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { describe, it } from 'node:test';

import { create, ts } from '@custom-elements-manifest/analyzer/index.js';
import { litPlugin } from '@custom-elements-manifest/analyzer/src/features/framework-plugins/lit/lit.js';

import { customElementInlineReadmePlugin } from './index.ts';

describe('cem-plugin-inline-readme', () => {
  it('should add readme to manifest', async () => {
    const path = join(import.meta.dirname, '../../../fixtures/button.component.ts');
    const content = await readFile(resolve(path), 'utf-8');
    const source = ts.createSourceFile(path, content, ts.ScriptTarget.ES2015, true);

    const manifest = create({
      modules: [source],
      plugins: [...litPlugin(), customElementInlineReadmePlugin({ loadReadme: () => '# Readme' })],
      context: { dev: false },
    });

    assert.equal(manifest.modules[0].declarations[0].readme, '# Readme');
  });
});
