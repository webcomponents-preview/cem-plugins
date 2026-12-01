import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { describe, it } from 'node:test';

import { create, ts } from '@custom-elements-manifest/analyzer/index.js';
import { litPlugin } from '@custom-elements-manifest/analyzer/src/features/framework-plugins/lit/lit.js';

import { customElementGroupingPlugin } from './index.ts';

describe('cem-plugin-grouping', () => {
  it('should add groups to manifest', async () => {
    const path = join(import.meta.dirname, '../../../fixtures/button.component.ts');
    const content = await readFile(resolve(path), 'utf-8');
    const source = ts.createSourceFile(path, content, ts.ScriptTarget.ES2015, true);

    const manifest = create({
      modules: [source],
      plugins: [...litPlugin(), customElementGroupingPlugin({ addGroups: () => ['foo'] })],
      context: { dev: false },
    });

    assert.deepEqual(manifest.modules[0].declarations[0].groups, ['foo']);
  });
});
