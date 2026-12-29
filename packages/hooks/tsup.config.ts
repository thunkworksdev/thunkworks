import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  clean: true,
  dts: true,
  // Hooks only run in client components (React Server Components / Next.js app router).
  banner: { js: "'use client';" },
});
