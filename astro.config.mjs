import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import about from './content/data/about.ts';

export default defineConfig({
  site: about.website,
  srcDir: './projects/portfolio/src',
  publicDir: './projects/portfolio/public',
  outDir: './dist/projects/portfolio',
  output: 'static',
  // Let dev and preview resolve slashless URLs. Firebase redirects real directories.
  trailingSlash: 'ignore',
  // Firebase's content security policy only allows external, same-origin assets.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } }
});
