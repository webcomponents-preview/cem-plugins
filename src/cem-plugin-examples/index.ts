import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

import type { Plugin } from '@custom-elements-manifest/analyzer';
import type { ClassDeclaration } from 'custom-elements-manifest/schema';

declare module 'custom-elements-manifest/schema' {
  interface ClassDeclaration {
    /**
     * Code examples, either annotated by `@example` tags or provided by a markdown file.
     */
    examples?: string[];
  }
}

// as the plugin is created by a factory function, we can provide some options
interface PluginOptions {
  // the markdown file name to look for
  exampleFileName?: string | ((componentFileName: string, componentClassName?: string) => string);
}

/**
 * Plugin for `@custom-elements-manifest/analyzer` that adds code examples to the manifest that
 * are either annotated with the `@example` tag or accompanied by a `example.md` markdown file.
 *
 * So each module with annotated or file based examples will receive an additional `examples`
 * property containing them as strings.
 */

export function customElementExamplesPlugin(options?: Partial<PluginOptions>): Plugin {
  return {
    name: 'custom-element-examples',
    analyzePhase({ ts, node, moduleDoc }) {
      // must be a class declaration
      if (!ts.isClassDeclaration(node)) {
        return;
      }

      // read the document of the module
      const className = node.name?.getText();
      const doc = moduleDoc.declarations?.find(
        (declaration): declaration is ClassDeclaration => declaration.kind === 'class' && declaration.name === className
      );
      if (!doc) {
        return;
      }

      // look up for docs of classes, but leave the property unset if there are no doc comments at all
      if (node.getChildren().some(ts.isJSDoc)) {
        const examples = ts
          .getJSDocTags(node)
          .filter(tag => tag.tagName.text === 'example')
          .map(tag => ts.getTextOfJSDocComment(tag.comment) ?? '');
        doc.examples = [...(doc.examples ?? []), ...examples];
      }

      // check for markdown files and add them as example
      const { fileName } = node.getSourceFile();
      const sourceFolder = dirname(fileName);
      const examplesFileName =
        typeof options?.exampleFileName === 'function'
          ? options.exampleFileName(fileName, className)
          : options?.exampleFileName || 'EXAMPLES.md';
      const examplesFile = resolve(sourceFolder, examplesFileName);
      if (existsSync(examplesFile)) {
        doc.examples = [...(doc.examples ?? []), readFileSync(examplesFile, 'utf-8')];
      }
    },
  };
}
