import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  clean: true,
  dts: true,
  // Components that use hooks or context must be client components (React Server Components / Next.js app router).
  banner: { js: "'use client';" },
});
