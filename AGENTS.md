# Project Instructions

React 19 + Vite + Storybook component library, styled with StyleBase and integrating
a few KendoReact components.

## Styling (StyleBase)

Before creating or modifying styles, components, stories, or any JSX/TSX that uses
StyleBase classes, read `node_modules/style-base/src/scss/STYLEBASE.md` and follow it.
It is the canonical StyleBase rule set (tokens, naming, logical properties, units,
layers, utilities, key abstracts). Do not copy its rules into this repo.

Run `yarn install` first if `node_modules/style-base` is missing. When working
against the local sibling clone (see README "Developing against a local StyleBase"),
read `../style-base/src/scss/STYLEBASE.md` instead.

Project-specific placement on top of those rules:

- StyleBase is a dependency (`style-base` in `package.json`, pinned to a tag). Never
  edit files under `node_modules/style-base`; change StyleBase in its own repository,
  tag a release, then bump the tag here.
- App-owned SCSS lives in `src/styles/`. `src/styles/app.scss` is the only entry
  (imported by `.storybook/preview.tsx`): StyleBase `main` first,
  then the app layers.
- Third-party theme CSS goes in `src/styles/vendor/` and loads into `@layer plugins`.
- Kendo-to-StyleBase token mapping goes in `src/styles/components/_kendo-overrides.scss`
  (`@layer components`, semantic tokens only).
- Any SCSS under `src/` may `@use 'abstracts/...'`: StyleBase's `src/scss` is on the
  Sass load path.
- Storybook is the only showcase: there is no standalone app or demo page. Show new
  components and variants as stories in `src/stories/`.

## Component discovery (Storybook MCP)

Before building or editing UI, use the **Storybook MCP** tools to discover the
existing components and their documented props/args. Build against the real
design system; do not invent component APIs.

- The MCP server is live only while Storybook runs (`yarn storybook`, at
  `http://localhost:6006/mcp`); it is registered in `.mcp.json`.
- Use `docs-list` / `docs-show` (and `docs-show-story`) to find components and
  their props; validate generated markup against the documented properties.
- Prefer existing components in `src/components/` over new ones.
- If the Storybook MCP is unavailable, read `src/components/` and `src/stories/`
  instead.
