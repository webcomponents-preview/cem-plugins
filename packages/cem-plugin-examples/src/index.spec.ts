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
    const path = join(import.meta.dirname, '../../../fixtures/button.component.ts');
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

  describe('parsing tags', () => {
    let tagged: SourceFile;

    before(async () => {
      const path = join(import.meta.dirname, '../../../fixtures/tagged.component.ts');
      const content = await readFile(resolve(path), 'utf-8');
      tagged = ts.createSourceFile(path, content, ts.ScriptTarget.ES2015, true);
    });

    it('should read every tag with its full text', () => {
      const manifest = create({
        modules: [tagged],
        plugins: [customElementExamplesPlugin({ exampleFileName: 'missing.md' })],
        context: { dev: false },
      });

      const [{ examples }] = manifest.modules[0].declarations;
      assert.equal(examples.length, 2);
      assert.match(examples[0], /^# First example/);
      assert.match(examples[0], /\{@link TaggedElement ?\}/);
      // the fixture keeps the line endings of the checkout, CRLF on windows
      assert.match(examples[0], /<tagged-element><\/tagged-element>\r?\n```$/);
      assert.equal(examples[1], '# Second example');
    });

    it('should leave classes without doc comments untouched', () => {
      const manifest = create({
        modules: [tagged],
        plugins: [customElementExamplesPlugin({ exampleFileName: 'missing.md' })],
        context: { dev: false },
      });

      const plain = manifest.modules[0].declarations.find(({ name }: { name: string }) => name === 'PlainElement');
      assert.ok(plain);
      assert.ok(!('examples' in plain));
    });

    it('should resolve the example file name by callback', () => {
      const fileNames: string[] = [];
      const manifest = create({
        modules: [tagged],
        plugins: [
          customElementExamplesPlugin({
            exampleFileName: (componentFileName, componentClassName) => {
              fileNames.push(`${componentClassName}@${componentFileName}`);
              return '../fixtures/EXAMPLES.md';
            },
          }),
        ],
        context: { dev: false },
      });

      assert.equal(fileNames.length, 2);
      const [withTags, plain] = manifest.modules[0].declarations;
      assert.equal(withTags.examples.length, 3);
      assert.match(withTags.examples[2], /^# Example 2/);
      assert.equal(plain.examples.length, 1);
      assert.match(plain.examples[0], /^# Example 2/);
    });
  });
});
