#!/usr/bin/env node
/*
 * check-favicons.js: no page of the site without its icon in the browser.
 *
 *   node scripts/check-favicons.js
 *
 * Asked for by the owner on 2026-12-30. Every HTML file of the repo has to carry the
 * same four icon lines, redirects and check pages included, and the files they name have
 * to be what they say. The generators run this after writing their pages, so a new page
 * without the lines makes them fail. Needs nothing installed. After changing LINES, run the
 * four generators one by one: each fails until the last one has written its pages.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LINES = [
  '<link rel="icon" href="/assets/favicon.ico" sizes="any">',
  '<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">',
  '<link rel="icon" type="image/png" sizes="192x192" href="/assets/favicon-192.png">',
  '<link rel="apple-touch-icon" href="/assets/favicon-180.png">',
];
/* The fixture is a copy of a page of Garmin's, not one of ours. */
const SKIP = new Set(['.git', 'node_modules', 'scripts/fixtures']);

const pages = (dir = '') => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((f) => {
  const name = path.posix.join(dir, f.name);
  if (SKIP.has(name)) return [];
  return f.isDirectory() ? pages(name) : /\.html?$/i.test(name) ? [name] : [];
});
const attributes = (tag) => Object.fromEntries([...tag.matchAll(/([a-z-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)].map((m) => [m[1].toLowerCase(), m[2] ?? m[3]]));
const same = (tag) => JSON.stringify(Object.entries(attributes(tag)).sort());

function check() {
  const wrong = [];
  const list = pages();
  if (!list.length) wrong.push('no page was found to check');
  list.forEach((page) => {
    const head = fs.readFileSync(path.join(ROOT, page), 'utf8').replace(/<!--[\s\S]*?-->/g, '').split(/<body[\s>]/i)[0];
    const has = (head.match(/<link\b[^>]*>/gi) || []).filter((t) => /icon/i.test(attributes(t).rel || '')).map(same);
    const missing = LINES.filter((l) => !has.includes(same(l))).map((l) => /href="\/assets\/([^"]+)"/.exec(l)[1]);
    if (missing.length) wrong.push(page + ' has no line for ' + missing.join(', '));
    if (has.length > LINES.length) wrong.push(page + ' has an icon line too many');
  });

  const file = (name) => { try { return fs.readFileSync(path.join(ROOT, name)); } catch (e) { wrong.push(name + ' does not exist'); return Buffer.alloc(0); } };
  [32, 180, 192, 512].forEach((size) => {
    const png = file(`assets/favicon-${size}.png`);
    if (png.length && !(png.subarray(1, 4).toString() === 'PNG' && png.readUInt32BE(16) === size && png.readUInt32BE(20) === size)) wrong.push(`assets/favicon-${size}.png is not a PNG of ${size} px`);
  });
  const ico = file('assets/favicon.ico');
  if (ico.length && ico.readUInt32LE(0) !== 0x10000) wrong.push('assets/favicon.ico is not an icon');
  /* What a browser asks for when nobody tells it where the icon is, as on a picture or a missing page. */
  if (!file('favicon.ico').equals(ico)) wrong.push('favicon.ico, at the root, is not the same as assets/favicon.ico');

  if (wrong.length) {
    console.error('Icons: ' + wrong.length + ' wrong\n  ' + wrong.join('\n  ') + '\nThe <head> of every page carries these lines:\n  ' + LINES.join('\n  '));
    process.exitCode = 1;
  } else console.log('Icons: the ' + list.length + ' pages have theirs');
  return wrong;
}

if (require.main === module) check();
module.exports = { check, LINES };
