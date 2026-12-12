import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  output: 'static',
  site: 'https://ratibordas.github.io',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [{
    name: 'local-design-prototype',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command === 'dev') {
          injectRoute({
            pattern: '/prototype/',
            entrypoint: fileURLToPath(new URL('./prototype/page.astro', import.meta.url)),
          });
        }
      },
    },
  }],
});
