// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://joeysheridan.com',
  // Each page builds to /path/index.html; the CloudFront function in infra/ maps /path/ to it.
  trailingSlash: 'ignore',
  // Contact was folded into About (2026-12-02).
  redirects: {
    '/contact': '/about/#contact',
    '/philosophy': '/manifesto/',
    '/notes': '/manifesto/',
  },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
