declare module '@custom-elements-manifest/to-markdown' {
  import type { Module } from 'custom-elements-manifest/schema';

  export interface Options {
    private: 'all' | 'details' | 'hidden';
    headingOffset: number;
    classNameFilter: string;
    omitSections: string[];
    omitDeclarations: string[];
  }
  export function customElementsManifestToMarkdown(manifest: { modules: Module[] }, options?: Partial<Options>): string;
}

declare module '@custom-elements-manifest/analyzer/index.js' {
  import type { Plugin } from '@custom-elements-manifest/analyzer';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const create: (options: { modules: any[]; plugins: Plugin[]; context: { dev: boolean } }) => any;
  const ts: typeof import('typescript');

  export { create, ts };
}

declare module '@custom-elements-manifest/analyzer/src/features/framework-plugins/lit/lit.js' {
  import type { Plugin } from '@custom-elements-manifest/analyzer';

  export const litPlugin: () => Plugin[];
}
