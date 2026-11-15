// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// Static by default. Dashboard routes opt into server rendering with `export const prerender = false`.
export default defineConfig({
  output: 'static',
  adapter: cloudflare(),
  site: 'https://meezabz.com',
});
