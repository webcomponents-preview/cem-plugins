import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';

import type { Plugin } from '@custom-elements-manifest/analyzer';
import { customElementsManifestToMarkdown } from '@custom-elements-manifest/to-markdown';
import type { ClassDeclaration } from 'custom-elements-manifest/schema';
import type * as WebComponentAnalyzer from 'web-component-analyzer';

declare module 'custom-elements-manifest/schema' {
  interface ClassDeclaration {
    /**
     * The generated readme contents of the class, if `addInlineReadme` is enabled.
     */
    readme?: string;
  }
}

/**
 * Options of the `@custom-elements-manifest/to-markdown` transformer.
 */
export interface CemOptions {
  private: 'all' | 'details' | 'hidden';
  headingOffset: number;
  classNameFilter: string;
  omitSections: string[];
  omitDeclarations: string[];
}

// as the plugin is create by factory function, we can provide some options
type PluginOptions = {
  /**
   * Provide a function that provides a path to store the readme file to.
   */
  outputPath(componentPath?: string): string;

  /**
   * Like the `@webcomponents-preview/cem-plugin-inline-readme` plugin, we can
   * additionally add the generated readme as `readme` property to the manifest.
   */
  addInlineReadme?: boolean;
} & (
  | {
      transformer: 'cem';
      transformerOptions?: Partial<CemOptions>;
    }
  | {
      transformer: 'wca';
    }
);

// the `import` entry of web-component-analyzer is not loadable by node (named imports from typescript's
// commonjs build), so we have to take the `require` entry and load it lazily, only if it is actually used
const require = createRequire(import.meta.url);
const loadWebComponentAnalyzer = () => require('web-component-analyzer') as typeof WebComponentAnalyzer;

export const GENERATOR_COMMENT = '<!-- Auto Generated Below -->';

/**
 * A plugin for `@custom-elements-manifest/analyzer` that can be used to generate README.md files.
 *
 * The files are rendered from the finished manifest, so inherited members and tag names that are
 * registered via `customElements.define()` are part of them.
 */
export function customElementGenerateReadmesPlugin(options: PluginOptions): Plugin {
  const { outputPath, transformer } = options;

  // web-component-analyzer works on the source text, which is not part of the manifest
  const sources = new Map<string, string>();

  return {
    name: 'custom-element-generate-readmes',
    initialize() {
      sources.clear();
    },
    analyzePhase({ ts, node, moduleDoc }) {
      if (transformer === 'wca' && ts.isSourceFile(node) && moduleDoc.path !== undefined) {
        sources.set(moduleDoc.path, node.getText());
      }
    },
    packageLinkPhase({ customElementsManifest }) {
      customElementsManifest.modules
        .filter(({ declarations }) => declarations?.some(({ kind }) => kind === 'class'))
        .forEach(moduleDoc => {
          // we use the markdown transformer to generate the markdown
          let markdown: string;
          if (transformer === 'cem') {
            markdown = customElementsManifestToMarkdown({ modules: [moduleDoc] }, options.transformerOptions);
          } else {
            const source = sources.get(moduleDoc.path);
            if (source === undefined) {
              return;
            }
            const { analyzeText, transformAnalyzerResult } = loadWebComponentAnalyzer();
            const { program, results } = analyzeText(source);
            markdown = transformAnalyzerResult('markdown', results, program);
          }

          // request the output path and read an eventually existing readme
          const readmePath = resolve(outputPath(moduleDoc.path));
          const existing = existsSync(readmePath) ? readFileSync(readmePath, 'utf-8') : '';

          // if there is already a readme, we add the markdown below the comment
          let readme: string;
          if (existing.includes(GENERATOR_COMMENT)) {
            const [before] = existing.split(GENERATOR_COMMENT);
            readme = `${before}${GENERATOR_COMMENT}\n\n${markdown}`;
          } else {
            readme = `${GENERATOR_COMMENT}\n\n${markdown}`;
          }

          // align line endings to LF
          readme = readme.replace(/\r\n/g, '\n');

          // add readme inline to the manifest
          if (options.addInlineReadme) {
            moduleDoc.declarations
              ?.filter((declaration): declaration is ClassDeclaration => declaration.kind === 'class')
              .forEach(declaration => {
                declaration.readme = readme;
              });
          }

          // write the result, but don't touch unchanged files to keep watchers and timestamps calm
          if (readme !== existing) {
            mkdirSync(dirname(readmePath), { recursive: true });
            writeFileSync(readmePath, readme);
          }
        });
    },
  };
}
