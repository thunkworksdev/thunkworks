import { defineConfig } from 'tsup';

export default defineConfig([
  {
    entry: {
      index: 'src/index.ts',
      components: 'src/components/index.ts',
      theme: 'src/theme/index.ts',
    },
    format: ['esm'],
    dts: true,
    // Components use context and hooks, so they must be client components.
    banner: { js: "'use client';" },
  },
  {
    // Kept free of 'use client' so these can also be called from server components.
    entry: { factory: 'src/factory/index.ts', utils: 'src/utils/index.ts' },
    format: ['esm'],
    dts: true,
  },
]);
