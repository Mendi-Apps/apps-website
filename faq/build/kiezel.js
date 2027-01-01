/* What Kiezel Pay writes over the app once the free trial is over: a code to type on its page.
   The code is made up. And that page, for who has already paid: all of it is in English, in
   every language. Looked at on 2027-01-01. */
'use strict';
const { BLUE, FACE, on, word, watch, small: put, say, phone, field } = require('./drawings.js').parts;
const { small } = require('./settings.js');

const CODE = '685164', EMAIL = 'you@example.com';
const ROWS = [[-62, 15, 'Please go to'], [-40, 21, 'www.kzl.io/code'], [-15, 15, 'and enter this code:'], [16, 38, CODE], [50, 14, 'Note: it can take up to'], [68, 14, '5 minutes to refresh']];
const screen = () => `<g ${FACE} fill="#fff">${ROWS.map(([y, size, text]) => word(0, y, size, text)).join('')}</g>`;

/* ---------- from the code to the app, for who has already paid ---------- */

const INK = '#15171a', W = 200, MID = W / 2;
const middle = (y, size, text, extra = '') => say(MID, y, size, text, ` text-anchor="middle"${extra || ` fill="${INK}"`}`);
const button = (y, text) => `<rect x="24" y="${y}" width="${W - 48}" height="34" rx="8" fill="${INK}"/>${middle(y + 22, 14, text, ' font-weight="600" fill="#fff"')}`;
const tap = (list, still, y) => on(list, still, `<circle class="tap" cx="${MID}" cy="${y}" r="15" fill="${BLUE}" fill-opacity=".35" stroke="${BLUE}" stroke-width="3"/>`);
const page = (address, body) => phone(60, 6, W, 258, `<rect x="14" y="26" width="${W - 28}" height="20" rx="10" fill="#e3e6ea"/>${middle(40, 12, address)}${body}`);
const box = (y, name) => `${say(24, y, 13, name, ` fill="${INK}"`)}<rect x="24" y="${y + 7}" width="${W - 48}" height="32" rx="8" fill="#fff" stroke="#b9bfc7"/>`;
const title = (text) => middle(80, 18, text, ` font-weight="600" fill="${INK}"`);

const STEPS = {
  /* The trial of an app of the bundle ends, and the code comes up. */
  code(S) {
    const still = 1;
    return { still, times: [2200, 4200], body: put(160, 135, 0.96, watch(on('0', still, field(S, 9)) + on('1', still, screen()), { strap: 16 })) };
  },
  choose() {
    const still = 1;
    return {
      still, times: [1600, 2600],
      body: page('kzl.io/code', `${on('0-1', still, title('Enter Code'))}${box(108, 'Code')}${button(162, 'Continue')}${middle(225, 14, 'Already Purchased', ` font-weight="600" text-decoration="underline" fill="${INK}"`)}${tap('1', still, 220)}`)
    };
  },
  unlock() {
    const still = 7, typed = (y, size, text, list) => on(list, still, say(33, y, size, text, ` fill="${INK}"`));
    const mail = [3, 9, EMAIL.length].map((n, i) => typed(136, 15, EMAIL.slice(0, n), i < 2 ? String(i + 1) : '3-7')).join('');
    const code = [2, 4, CODE.length].map((n, i) => typed(195, 15, CODE.slice(0, n), i < 2 ? String(i + 4) : '6-7')).join('');
    return {
      still, times: [1000, 350, 350, 900, 350, 350, 900, 2200],
      body: page('kiezelpay.com', `${on('0-7', still, title('Already Purchased'))}${box(108, 'Email Address')}${box(167, 'Code')}${mail}${code}${button(212, 'Unlock')}${tap('7', still, 229)}`)
    };
  },
  open(S) {
    const still = 1;
    return { still, times: [2600, 4200], body: put(160, 135, 0.96, watch(on('0', still, screen()) + on('1', still, field(S, 9)), { strap: 16 })) };
  }
};
const WORDS = [...ROWS.map((r) => r[2]), 'kzl.io/code', 'kiezelpay.com', 'Enter Code', 'Code', 'Continue', 'Already Purchased', 'Email Address', 'Unlock',
  ...[3, 9, EMAIL.length].map((n) => EMAIL.slice(0, n)), ...[2, 4].map((n) => CODE.slice(0, n))];

module.exports = () => small(screen(), ' large');
Object.assign(module.exports, { screen, CODE, steps: STEPS, WORDS });
