// Run after `astro build` for a demo or preview deploy (for example a workers.dev link shown to a client).
// It tells search engines not to index the demo. Do NOT run it for the real launch on meezabz.com.
import { appendFileSync, writeFileSync, existsSync } from 'node:fs';

const dir = new URL('../dist/client/', import.meta.url);
const headers = new URL('_headers', dir);
const robots = new URL('robots.txt', dir);
const block = '\n/*\n  X-Robots-Tag: noindex, nofollow\n';
if (existsSync(headers)) appendFileSync(headers, block); else writeFileSync(headers, block.trimStart());
writeFileSync(robots, 'User-agent: *\nDisallow: /\n');
console.log('demo build: noindex headers and robots.txt written');
