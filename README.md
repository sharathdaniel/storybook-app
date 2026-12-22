# storybook-app

A **React + Storybook component library**, styled with [StyleBase](https://github.com/sharathdaniel/style-base) and integrating [KendoReact](https://www.telerik.com/kendo-react-ui) components.

It pairs a small set of token-driven UI primitives (Button, Badge, form controls) with a few KendoReact components, all themed through the StyleBase SCSS system and explorable in Storybook.

---

## Live

- **Storybook:** https://sharathdaniel.com/storybook-app/

Storybook is the only showcase: there is no separate demo app. The old
`/storybook-app/storybook/` address redirects to the root.

---

## Stack

- **React 19** + **TypeScript**
- **Vite**: Storybook's builder (Sass load path, Vitest config)
- **Storybook 11**: component explorer and docs
- **KendoReact**: DatePicker, DropDownList, NumericTextBox (free-tier components)
- **StyleBase**: SCSS architecture (tokens, themes, CSS layers)

---

## Getting Started

Uses **Yarn 4** (`packageManager` in `package.json`). The release is committed in `.yarn/releases/` and referenced by `yarnPath`, so Corepack (`corepack enable`) and a global classic Yarn 1.22 both run the same Yarn 4. Like style-base, it keeps Yarn 4's defaults: dependency install scripts are off, and versions published in the last 24 hours are held back (`npmMinimalAgeGate`).

```bash
yarn install

yarn storybook        # component explorer → http://localhost:6006
yarn typecheck        # TypeScript check
yarn build-storybook  # static Storybook build → storybook-static/
```

Quality:

```bash
yarn lint             # ESLint (TS/React/stories)
yarn lint:scss        # Stylelint (SCSS)
yarn format:check     # Prettier check
yarn test             # Vitest: every story runs as a browser test in light and dark, incl. axe a11y checks
```

---

## What's Inside

```
src/
├── components/   StyleBase UI primitives: Button, IconButton, Badge,
│                 TextField, Textarea, Checkbox, Radio, Toggle
├── stories/      Storybook stories (incl. 3 KendoReact components)
├── icons/        SVG sprite icon system
└── styles/       App styles: entry (app.scss), Kendo theme + token map
```

Components use React 19's ref-as-prop pattern and consume only StyleBase semantic
tokens, so they stay theme-aware (light/dark) without per-component overrides.

The KendoReact theme is scoped to only the components in use, keeping the CSS
bundle lean (see `src/styles/vendor/`).

---

## Styling (StyleBase)

StyleBase is a dependency, installed from GitHub at a pinned tag
(`"style-base": "github:sharathdaniel/style-base#vX.Y.Z"` in `package.json`), not a copy.
Its SCSS (tokens, abstracts, base, components, layout, utilities) is on the Sass load path
(`node_modules/style-base/src/scss`, set in `vite.config.ts`), on a layered cascade:
`reset, base, plugins, components, utilities`.

`src/styles/app.scss` is the single entry: it loads StyleBase's `main`, then the
app-owned layers that are not part of StyleBase:

- `src/styles/vendor/`: the KendoReact theme, compiled selectively into `@layer plugins`
- `src/styles/components/_kendo-overrides.scss`: maps Kendo's `--kendo-color-*` onto
  StyleBase semantic tokens, in `@layer components`

App SCSS uses StyleBase mixins as usual: `@use 'abstracts/mixins/breakpoint' as *;`.
Yarn 4 only fetches git dependencies listed in `approvedGitRepositories` (`.yarnrc.yml`).

- **Architecture & rules:** the canonical StyleBase rules ship with the package, in `node_modules/style-base/src/scss/STYLEBASE.md`. [`AGENTS.md`](AGENTS.md) points AI agents at that file and adds this repo's placement rules. Claude Code reads it via `CLAUDE.md` and `.claude/rules/`, and Cursor via `.cursor/rules/`.
- **Full StyleBase docs:** https://github.com/sharathdaniel/style-base
- **Adopting StyleBase elsewhere:** [StyleBase installation guide](https://github.com/sharathdaniel/style-base/blob/main/INSTALLATION.md)

---

## Tooling

- **Stylelint** + **Prettier**: SCSS linting and formatting
- **Vitest** (browser mode, via `@storybook/addon-vitest`): runs every story as a
  Playwright/Chromium test, once per theme; a11y violations fail the run (`a11y: { test: 'error' }`)
- **Husky** + **lint-staged**: pre-commit enforcement
- **GitHub Actions**: `ci.yml` gates PRs (lint, format, type-check, story tests,
  Storybook build); on `main`, `deploy.yml` runs the same checks, then publishes
  Storybook to GitHub Pages
- **LF line endings**: enforced via `.gitattributes`, `.editorconfig`, and Prettier

For this repo only:

```bash
git config core.autocrlf false
git config core.eol lf
```

---

## Developing against a local StyleBase

By default the app uses the StyleBase tag pinned in `package.json`. To try StyleBase
changes before releasing them, clone both repos side by side:

```
D:\Projects\Personal\style-base
D:\Projects\Personal\storybook-app
```

Then, in `storybook-app`:

```bash
yarn storybook:local  # Storybook (and its MCP server), SCSS from ../style-base/src/scss
```

It sets `STYLE_BASE_PATH=../style-base` (Yarn's script shell handles the variable on
Windows too). To make it stick for every command, including `yarn test` and
`yarn build-storybook`, create an untracked `.env.local` holding `STYLE_BASE_PATH=../style-base`;
delete it to go back to the pinned tag. The terminal prints
`[style-base] using local SCSS: …` whenever the local copy is in use. Saving a
StyleBase file hot-reloads the styles.

Only SCSS comes from the clone. Nothing is linked into `node_modules`, so
`package.json` and `yarn.lock` stay untouched.

### Sync process

1. **Change StyleBase** in `style-base`, checking it here with `yarn storybook:local`.
2. **Release it:** merge to `main` in `style-base`, bump `version` in its
   `package.json`, then tag and push:
   ```bash
   git tag -a v0.2.0 -m "StyleBase v0.2.0"
   git push origin v0.2.0
   ```
   Use semver: a breaking class or token rename is a minor bump while on `0.x`.
3. **Bump it here:**
   ```bash
   yarn up style-base@github:sharathdaniel/style-base#v0.2.0
   ```
   Update stories and components for any renamed classes (see the StyleBase commit
   log), run `yarn test` and `yarn build-storybook`, and open a PR.

---

## AI-Assisted Development (Storybook MCP)

`@storybook/addon-mcp` exposes a Model Context Protocol server while Storybook runs
(`http://localhost:6006/mcp`, registered in `.mcp.json`). AI coding agents can use it
to discover the real component APIs before generating UI; see the discovery rules in
[`AGENTS.md`](AGENTS.md).

---

## License

Released under the **Zero-Clause BSD License (0BSD)**; see [LICENSE](LICENSE).
