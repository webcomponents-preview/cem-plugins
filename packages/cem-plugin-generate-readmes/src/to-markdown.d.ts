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
