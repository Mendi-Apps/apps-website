/* Every word the drawings show, apart from numbers. A drawing never shows a translation of
   ours: only what the app and the watch really write in that language.

   app(name, lang)  the words of the app, copied from its source by app-strings.js. In a
                    language the app does not have, it writes in English, and so do the drawings.
   follower(lang)   the words of the page the followers of the Tracker open, /tracker/, which
                    is on this site and in all its languages.
   pairing(lang)    the same for /fm-pair/, where the teams of Football Matches are picked.
   menus(lang)      the menus of a Garmin watch, as Garmin's own manuals write them, short forms
                included. The other names of the path (Run, Run Settings, 1 field, Connect IQ
                Fields) are in no manual, so the watch shows a picture instead.
   contact(lang)    not in a drawing, but in the texts, as {contact}: the button of an app's page
                    in the Connect IQ store that writes to us, as the store shows it in that
                    language (apps.garmin.com/pt-BR/apps/…, read on 2027-01-01). */
'use strict';
const fs = require('fs');
const path = require('path');
const strings = require('./app-strings.json');

const APP = {
  pt: 'por', 'pt-pt': 'por', fr: 'fre', de: 'deu', ru: 'rus',
  es: 'spa', nl: 'dut', it: 'ita', ja: 'jpn', ko: 'kor', 'zh-cn': 'zhs'
};
const app = (name, lang) => strings[name][APP[lang]] || strings[name].eng;

/* Settings > this > the activity > its settings > this > this */
const MENUS = {
  en: ['Activities & Apps', 'Data Screens', 'Add New'],
  cs: ['Aktivity a aplikace', 'Datové obrazovky', 'Nová položka'],
  da: ['Aktiviteter og apps', 'Skærmbilleder', 'Tilføj ny'],
  de: ['Aktivitäten und Apps', 'Datenseiten', 'Neu hinzufügen'],
  el: ['Δραστηρ. & εφαρμογές', 'Οθόνες δεδομένων', 'Προσθ. νέου'],
  es: ['Activid. y aplicac.', 'Pantallas de datos', 'Añadir'],
  fi: ['Suoritukset ja sovellukset', 'Tietonäkymät', 'Lisää uusi'],
  fr: ['Activités et applications', 'Écrans de données', 'Ajouter nouv.'],
  he: ['פעילויות ואפליקציות', 'מסכי נתונים', 'הוסף חדש'],
  hr: ['Aktivnosti i aplikacije', 'Zasloni s podacima', 'Dodaj novo'],
  hu: ['Tevékeny. és alkalmazások', 'Adatképernyők', 'Új hozzáadása'],
  id: ['Aktivitas & Apps', 'Layar Data', 'Tambah'],
  it: ['Attività e app', 'Pagine Dati', 'Agg. nuovo'],
  ja: ['アクティビティ＆アプリ', 'データページ', '＋追加'],
  ko: ['활동 및 앱', '데이터 화면', '새로 추가'],
  nb: ['Aktiviteter og apper', 'Dataskjermer', 'Legg til ny'],
  nl: ['Activiteiten en apps', 'Gegevensschermen', 'Voeg toe'],
  pl: ['Aktywności i aplikacje', 'Ekrany danych', 'Dodaj nowy'],
  pt: ['Atividades e aplicativos', 'Visor de dados', 'Adic. novo'],
  'pt-pt': ['Atividades e aplicações', 'Ecrãs de dados', 'Adicionar novo'],
  ru: ['Занятия и приложения', 'Экраны данных', 'Добавить новый элемент'],
  sk: ['Aktivity a aplikácie', 'Obrazovky s údajmi', 'Pridať nové'],
  sl: ['Dejavnosti in programi', 'Podatkovni zasloni', 'Dodaj novo'],
  sv: ['Aktiviteter och appar', 'Datasidor', 'Lägg till ny'],
  th: ['กิจกรรมและแอป', 'หน้าจอข้อมูล', 'เพิ่มใหม่'],
  'zh-cn': ['活动与应用', '数据页面', '新增'],
  'zh-tw': ['活動與應用程式', '資料畫面', '新增']
};
/* No manual in Malay was found with these names, so Malay shows the English ones. */
MENUS.ms = MENUS.en;

const menus = (lang) => MENUS[lang];

/* Choosing a watch face, as Garmin's manuals write it: the menu, the button that puts it on
   and the one with its options. Where no manual gives the last one, the watch shows a picture
   instead, and the text describes it. */
const FACES = {
  en: ['Watch Face', 'Apply', 'Customize'],
  cs: ['Vzhled hodinek', 'Použít', 'Přizpůsobit'],
  da: ['Urskive', 'Anvend', 'Tilpas'],
  de: ['Displaydesign', 'Anwenden', 'Anpassen'],
  el: ['Καντράν ρολογιού', 'Εφαρμογή'],
  es: ['Pantalla para el reloj', 'Aplicar', 'Personalizar'],
  fi: ['Kellotaulu', 'Käytä', 'Mukauta'],
  fr: ['Cadran de montre', 'Appliquer', 'Personnaliser'],
  he: ['פרצוף שעון', 'החל'],
  hr: ['Izgled sata', 'Primijeni', 'Prilagodi'],
  hu: ['Számlap', 'Alkalmazás'],
  id: ['Tampilan Jam', 'Terapkan'],
  it: ['Quadrante orologio', 'Applica', 'Personalizza'],
  ja: ['ウォッチフェイス', '適用'],
  ko: ['시계 화면', '적용'],
  nb: ['Urskive', 'Bruk', 'Tilpass'],
  nl: ['Wijzerplaat', 'Toepassen', 'Aanpassen'],
  pl: ['Tarcza zegarka', 'Zastosuj', 'Dostosuj'],
  pt: ['Visor do relógio', 'Aplicar', 'Personalizar'],
  'pt-pt': ['Mostrador de relógio', 'Aplicar', 'Personalizar'],
  ru: ['Циферблат', 'Применить', 'Настроить'],
  sk: ['Obrázok pozadia', 'Použiť'],
  sl: ['Videz ure', 'Uporabi', 'Prilagodi'],
  sv: ['Urtavla', 'Verkställ', 'Anpassa'],
  th: ['หน้าปัดนาฬิกา', 'ใช้'],
  'zh-cn': ['表盘', '应用'],
  'zh-tw': ['錶面', '套用']
};
FACES.ms = FACES.en;
const faces = (lang) => FACES[lang];

/* The texts of /tracker/ and of /fm-pair/ are an object inside the page itself. */
const wordsOf = (page) => {
  const html = fs.readFileSync(path.join(__dirname, '..', '..', page, 'index.html'), 'utf8');
  const found = /\n  var I18N = (\{[\s\S]*?\n  \});/.exec(html);
  if (!found) throw new Error('the texts of /' + page + '/ could not be read');
  const all = require('vm').runInNewContext('(' + found[1] + ')');
  return (lang) => {
    if (!all[lang]) throw new Error('/' + page + '/ is not in ' + lang);
    return all[lang];
  };
};
const follower = wordsOf('tracker'), pairing = wordsOf('fm-pair');

/* Never the button beside it, "Report a Problem": that one complains to Garmin. */
const CONTACT = {
  en: 'Contact Developer',
  cs: 'Kontaktovat vývojáře',
  da: 'Kontakt udvikleren',
  de: 'Mit Entwickler Kontakt aufnehmen',
  el: 'Επικοινωνία με τον προγραμματιστή',
  es: 'Comuníquese con el desarrollador',
  fi: 'Ota yhteys kehittäjään',
  fr: 'Contacter le développeur',
  he: 'צור קשר עם המפתח',
  hr: 'Obrati se programeru',
  hu: 'Üzenet a fejlesztőnek',
  id: 'Hubungi Pengembang',
  it: 'Contatta sviluppatore',
  ja: '開発者へのお問い合わせ',
  ko: '개발업체에 문의',
  ms: 'Hubungi Pembangun',
  nb: 'Ta kontakt med utvikleren',
  nl: 'Neem contact op met ontwikkelaar',
  pl: 'Skontaktuj się z producentem',
  'pt-pt': 'Contactar o programador',
  pt: 'Entre em contato com o desenvolvedor',
  ru: 'Связаться с разработчиком',
  sk: 'Kontaktovať vývojára',
  sl: 'Obrnite se na razvijalca',
  sv: 'Kontakta utvecklaren',
  th: 'ติดต่อผู้พัฒนา',
  'zh-cn': '联系开发人员',
  'zh-tw': '聯絡開發人員'
};
const contact = (lang) => { if (!CONTACT[lang]) throw new Error('names.js has no contact button in ' + lang); return CONTACT[lang]; };

module.exports = { app, follower, pairing, menus, faces, contact, strings };
