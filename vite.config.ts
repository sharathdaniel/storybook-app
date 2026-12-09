/// <reference types="vitest/config" />
import { createLogger, defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // StyleBase SCSS: the installed package (pinned tag) by default, or a local clone
  // when STYLE_BASE_PATH is set (`yarn dev:local` / `yarn storybook:local`, or a
  // `.env.local` file). See README "Developing against a local StyleBase".
  const localStyleBase = loadEnv(mode, '.', 'STYLE_BASE_').STYLE_BASE_PATH;
  const styleBaseScss = localStyleBase
    ? `${localStyleBase.replace(/[\\/]+$/, '')}/src/scss`
    : 'node_modules/style-base/src/scss';
  if (localStyleBase) createLogger().info(`[style-base] using local SCSS: ${styleBaseScss}`);

  return {
    // Served from https://<user>.github.io/storybook-app/ on GitHub Pages.
    // Dev server stays at root.
    base: command === 'build' ? '/storybook-app/' : '/',
    plugins: [react()],
    css: {
      preprocessorOptions: {
        scss: {
          // StyleBase's src/scss on the load path, so app SCSS can
          // `@use 'abstracts/...'` and src/styles/app.scss can load its `main`.
          loadPaths: [styleBaseScss],
          // Silence Dart Sass deprecation warnings originating in node_modules
          // (the Kendo theme SCSS we now compile selectively).
          quietDeps: true,
        },
      },
    },
    test: {
      projects: [
        {
          // Inherit this root config (react plugin, scss loadPaths) into the project.
          extends: true,
          // Runs every story as a browser test; also runs the a11y checks
          // configured in .storybook/preview.tsx (parameters.a11y). Preview
          // annotations are applied automatically (Storybook >= 10.3).
          plugins: [storybookTest({ configDir: '.storybook' })],
          test: {
            name: 'storybook',
            browser: {
              enabled: true,
              headless: true,
              provider: playwright(),
              instances: [{ browser: 'chromium' }],
            },
          },
        },
      ],
    },
  };
});
