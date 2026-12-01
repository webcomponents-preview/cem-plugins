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
