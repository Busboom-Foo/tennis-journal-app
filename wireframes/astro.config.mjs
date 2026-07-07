import { defineConfig } from 'astro/config';

// Wireframe project — kept deliberately spare. Pages are .astro files in src/pages.
// wired-elements is loaded via <script> in the layout because it is a web component
// library; no integration needed.
//
// Published to GitHub Pages as a project site at
// https://busboom-foo.github.io/tennis-journal-app/, so `base` is the repo name.
// Internal links are written relative to the <base href> set in the layout, which
// makes them resolve under this prefix in both `astro dev` and production.

export default defineConfig({
  site: 'https://busboom-foo.github.io',
  base: '/tennis-journal-app',
});
