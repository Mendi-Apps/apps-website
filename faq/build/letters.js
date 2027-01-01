/* How wide a text is in the drawings, for each unit of its size. The widths are the ones of
   the fonts of the page: IBM Plex Sans 600 (the 400 is a little narrower) and Roboto
   Condensed 700, the numbers of the watch. Taken from the packages @fontsource/ibm-plex-sans
   and @fontsource/roboto-condensed with fontTools (`hmtx`), in hundredths.

   Hebrew, Thai, Japanese, Korean and Chinese come from a font of the phone itself, so for them
   it is an estimate, on the wide side, and check.html measures the real thing. */
'use strict';
const WIDTHS = {
  sans: [
    [0.24, ' \u00a0'],
    [0.26, '\'′'],
    [0.28, 'ijìíîïĩīĭįıĵіїј'],
    [0.29, 'lĺļ‘’‚'],
    [0.30, ',.łſ'],
    [0.31, '!¡‹›'],
    [0.32, ':;·ΐίιϊ'],
    [0.33, '[]'],
    [0.34, '()³ľ'],
    [0.35, 'f²·¹'],
    [0.36, '{}'],
    [0.37, 'tţț'],
    [0.38, '|¦ťŧ'],
    [0.39, 'rŕŗř'],
    [0.40, '-‐‑'],
    [0.42, 'IºÌÍÎÏĨĪĬĮİŀΙΪІЇ•'],
    [0.43, 'ªζ'],
    [0.44, '/\\гѓґ'],
    [0.45, 'ξ'],
    [0.47, '"®°″'],
    [0.49, '?¿τт'],
    [0.50, 'szśŝşšźżžςѕș'],
    [0.51, 'cçćĉċčΓЃГсҐ'],
    [0.52, 'LvyýÿĹĻĽĿŷзуў“”„'],
    [0.53, 'ŁΊέγελνχэє'],
    [0.54, 'x¢х'],
    [0.55, 'Jg«»ĝğġģĳĴЈь'],
    [0.56, '*_aekoàáâãäåèéêëòóôõöāăąēĕėęěķĸōŏőδκοόаеоѐё'],
    [0.57, '§øθρбвчя'],
    [0.58, 'FTŢŤΤΰσυϋύТкќȚ'],
    [0.59, 'hnu£µðñùúûüĥħńņňŋŦũūŭůűųпђћџ‒–'],
    [0.60, '$+0123456789<=>EZ^`bdpq~¨¬¯±´¸ÈÉÊË×÷þđĒĔĖĘĚŹŻŽΕΖΞΣήβημЁЕЗийлнрѝ−'],
    [0.61, 'SŚŜŞŠЅȘ'],
    [0.62, '¤ЎУцъ'],
    [0.63, 'YÝŶŸΥΫ'],
    [0.64, 'CPV¥ÇÞĆĈĊČΡРСд'],
    [0.65, 'ĲπБЬ'],
    [0.66, '#BRXďŔŖŘΒΛΧάαЄВХЭ'],
    [0.67, 'A¶ÀÁÂÃÄÅĀĂĄΆΑΔЌАКЧЯẠ'],
    [0.68, 'KßĶΈΚ'],
    [0.69, 'DUÐÙÚÛÜĎĐŨŪŬŮŰŲ'],
    [0.70, 'ΠЏП'],
    [0.71, '&GOQÒÓÔÕÖØĜĞĠĢŌŎŐΟΩО'],
    [0.72, 'HNÑĤŃŅŇŊΗΘΝЍИЙЛНм'],
    [0.73, 'Ħ'],
    [0.74, 'ΌΏ'],
    [0.75, 'ψЪ'],
    [0.76, 'ΎφωώЦ'],
    [0.78, 'ы—'],
    [0.79, '©ΉДф'],
    [0.80, 'Ђ'],
    [0.81, 'Ћю'],
    [0.82, 'MwŵΜΨМ'],
    [0.83, '¾ш'],
    [0.84, '¼ж'],
    [0.85, 'Φљ'],
    [0.86, '½æŉщњ'],
    [0.87, '…'],
    [0.88, '→'],
    [0.89, 'mФ'],
    [0.90, '@'],
    [0.91, 'œ'],
    [0.92, 'Ы'],
    [0.95, 'WÆŴ'],
    [0.96, '%'],
    [0.99, 'Œ'],
    [1.00, 'ЖЮ'],
    [1.01, 'Ш'],
    [1.04, 'ЉЊ'],
    [1.06, 'Щ']
  ],
  face: [
    [0.16, '\'′'],
    [0.22, '’'],
    [0.23, ' \u00a0‘'],
    [0.24, ',‚'],
    [0.25, ';ijl|¦¸įĺļſіј'],
    [0.26, '![]ìíîïĩīĭıї'],
    [0.27, ':I¡ÌÍÎÏĨĪĬĮİĵΙΪІЇ›'],
    [0.28, '··‹'],
    [0.29, '.ł'],
    [0.30, '{}'],
    [0.31, 'tţŧΐίιϊț'],
    [0.32, '"()Ί″'],
    [0.33, '/`fr´ľŕŗřť'],
    [0.34, '²³¹'],
    [0.36, '-ŀ‐‑•'],
    [0.37, 'гѓ'],
    [0.38, '\\„'],
    [0.39, '^ª°“”'],
    [0.40, '_'],
    [0.41, 'ºґ'],
    [0.44, '¶'],
    [0.45, '*<>?svxyz«»¿ýÿśŝşšŷźżžγζνςзтухэєѕўș'],
    [0.46, 'c¯çćĉċčτс'],
    [0.47, 'a¨±×àáâãäåāăąξχа'],
    [0.48, '+FLek¥¬èéêëēĕėęěķĹĻĽĿΰλυϋύеѐё−'],
    [0.49, 'EJhnuÈÉÊËñùúûüĒĔĖĘĚĥĴŁńņňŉũūŭůűųΓΕάέαεЁЃЈГЕчьяђҐ'],
    [0.50, '=bdgopqðòóôõö÷øþĝğġģĳŋōŏőΞΣήδηορσόбвийклнопрћќѝџ'],
    [0.51, '$0123456789¢ħ'],
    [0.52, '£θЯ'],
    [0.53, '#ZÞĸŹŻŽΖβκ'],
    [0.54, 'STYÝŚŜŞŠŢŤŦŶŸΈΤΥΫЅЗТцȘȚ'],
    [0.55, 'KR§µĶŔŖŘΚμЌЎБУЬ–'],
    [0.56, 'BDX~ßĎđΒΛΧВКХд'],
    [0.57, 'CPUÇÙÚÛÜĆĈĊČďŨŪŬŮŰŲΡπРСЭъ'],
    [0.58, '&VÐĐĜĞĠĢЄ'],
    [0.59, 'GΎΩ'],
    [0.60, 'AOQÀÁÂÃÄÅÒÓÔÕÖØĀĂĄŌŎŐΆΏΑΘΟАОẠ'],
    [0.61, 'HNÑĤŃŅŇŊΌΗΝΠЍЏИЙЛНПЧ'],
    [0.62, '¼'],
    [0.63, 'wĦŵф'],
    [0.64, '%ΔΨ'],
    [0.65, 'Ђ'],
    [0.66, '½ΉφψЋДЪм—…'],
    [0.67, 'ΦЦ'],
    [0.69, '¤'],
    [0.70, '¾ю'],
    [0.71, 'ωώ'],
    [0.72, 'Фш'],
    [0.73, 'æы'],
    [0.74, 'mљњ'],
    [0.75, 'WŴж'],
    [0.76, 'MĲΜМЫ'],
    [0.77, '@œ'],
    [0.78, '©®'],
    [0.80, 'щ'],
    [0.82, 'ÆЮ'],
    [0.83, 'Ш'],
    [0.84, 'Œ'],
    [0.88, 'Ж'],
    [0.89, 'Щ'],
    [0.91, 'ЉЊ']
  ]
};
const FONTS = Object.fromEntries(Object.entries(WIDTHS).map(([font, rows]) => [font, new Map(rows.flatMap(([w, list]) => [...list].map((c) => [c, w])))]));
/* The vowels of Thai that go above or under a letter take no room, and a soft hyphen doesn't show. */
const NONE = /[\u00ad\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\u200e\u200f]/, WHOLE = /[\u2e80-\u9fff\uff00-\uff60]/;
const other = (c) => (NONE.test(c) ? 0 : WHOLE.test(c) ? 1 : /[\uac00-\ud7ff]/.test(c) ? 0.95 : 0.62);

const width = (text, font = 'sans') => [...text].reduce((sum, c) => sum + (FONTS[font].get(c) ?? other(c)), 0);

/* Where a text may go to the next line: after a space or a hyphen, where a long German or
   Scandinavian word is made of two, after the year of a date, and between the words of the
   languages that write without spaces. French: the colon stays with its word. */
const JOINTS = /(?<=^|[^\p{L}])(Durchschnitts|Geschwindigkeits|Gennemsnits|Genomsnitts|Gjennomsnitts)(?=\p{L}{4})|(?<=\p{L}{4})-(?=\p{L}{4})|(?<=\d)(年|년 ?)|(?<=.) (?![:;?!])/gu;
const words = new Intl.Segmenter('ja', { granularity: 'word' }), thai = new Intl.Segmenter('th', { granularity: 'word' });
function breaks(text) {
  const at = [...text.matchAll(/\d[年년]/.test(text) ? /(?<=\d)(年|년 ?)/g : JOINTS)].map((m) => m.index + m[0].length);
  const split = (segments) => [...segments].map((s) => s.index).filter((i) => i && /\p{L}/u.test(text[i]) && /\p{L}/u.test(text[i - 1]));
  if (/[\u0e00-\u0e7f]/.test(text)) at.push(...split(thai.segment(text)));
  else if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(text) && !/\d年/.test(text)) at.push(...split(words.segment(text)));
  return [...new Set(at)].sort((a, b) => a - b);
}
/* The part of a text between two of those places. A word that goes on in the next line gets a hyphen. */
const part = (text, from, to) => text.slice(from, to).trim() + (/[a-zà-ž]{2}$/.test(text.slice(from, to)) && /^[a-zà-ž]/.test(text.slice(to)) ? '-' : '');
module.exports = { width, breaks, part };
