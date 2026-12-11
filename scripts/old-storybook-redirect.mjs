// Storybook used to be published at /storybook-app/storybook/, under a demo app that
// has since been removed. Storybook is now the site root, so keep old links working
// with a redirect page at <outDir>/storybook/index.html (GitHub Pages has no
// server-side redirects).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.argv[2] ?? 'dist';
const dir = join(outDir, 'storybook');
mkdirSync(dir, { recursive: true });
writeFileSync(
  join(dir, 'index.html'),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Storybook has moved</title>
    <meta http-equiv="refresh" content="0; url=../" />
    <link rel="canonical" href="../" />
  </head>
  <body>
    <p>Storybook has moved to <a href="../">the site root</a>.</p>
  </body>
</html>
`,
);
