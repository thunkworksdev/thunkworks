import { defineConfig } from 'tsup';

// Types only: there is no runtime code in this package.
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  clean: true,
  dts: { only: true },
});
