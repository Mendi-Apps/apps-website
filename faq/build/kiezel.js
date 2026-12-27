/* What Kiezel Pay writes over the app once the free trial is over: a code to type on its page.
   The code is made up. */
'use strict';
const { FACE, word } = require('./drawings.js').parts;
const { small } = require('./settings.js');

const CODE = '685164';
const ROWS = [[-62, 15, 'Please go to'], [-40, 21, 'www.kzl.io/code'], [-15, 15, 'and enter this code:'], [16, 38, CODE], [50, 14, 'Note: it can take up to'], [68, 14, '5 minutes to refresh']];
const screen = () => `<g ${FACE} fill="#fff">${ROWS.map(([y, size, text]) => word(0, y, size, text)).join('')}</g>`;

module.exports = () => small(screen(), ' large');
module.exports.screen = screen;
module.exports.CODE = CODE;
