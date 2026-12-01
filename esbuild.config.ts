import { build } from 'esbuild';

// builds the package in the current working directory, see the `build` script of the packages
await build({
  entryPoints: ['src/index.ts'],
  outdir: 'dist',
  platform: 'node',
  target: 'node20',
  format: 'esm',
  bundle: true,
  // runtime dependencies are installed by the consumer, so they stay out of the bundle
  packages: 'external',
  logLevel: 'error',
});
