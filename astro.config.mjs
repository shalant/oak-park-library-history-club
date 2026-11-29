import { defineConfig } from 'astro/config';

// GitHub Pages serves a project site from a subfolder. With a custom domain,
// set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://shalant.github.io',
  base: '/oak-park-library-history-club/',
});
