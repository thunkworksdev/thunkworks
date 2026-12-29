---
"@thunkworks/core": minor
"@thunkworks/hooks": minor
"@thunkworks/types": minor
---

Support React 19 and ship compiled output.

- Packages are now ESM builds in `dist` with an `exports` map, instead of raw TypeScript source.
- `react` is a peer dependency (`^18 || ^19`) instead of a bundled dependency.
- `@thunkworks/core` can be installed again: it no longer depends on the unpublished `@thunkworks/style`.
- **Breaking:** the types namespace is `Thunkworks` (was `THUNKWORKS`), and `createFactory` / `createFactoryPolymorphic` are now `createStaticFactory` / `createPolymorphicFactory`.
- **Breaking:** `UnstyledButton`, `ButtonGroup`, `ButtonContext` and the bundled CSS were removed from `@thunkworks/core`; `Checkbox`, `Radio`, `Toggle`, `Field` and `Label` were added.
- `useScrollPosition` removes its listeners on unmount, and it and `useResizeObserver` no longer crash during server rendering.
