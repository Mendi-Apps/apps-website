/*
 * Only the words /v2/ has and the current site does not. Everything else (app
 * descriptions, section names, tracker, contact, footer) is read from
 * assets/js/i18n.js, so there is no second copy to keep in step.
 *
 * {n} is a number, {h} hours, {q} what was typed.
 * Languages whose plurals change with the number use the "Label: {n}" form.
 */
'use strict';

const KEYS = ['h1', 'downloads', 'week', 'tag_first', 'tag_top', 'tag_hot', 'try', 'try_sheet', 'install', 'gpay',
  'opens', 'close', 'clear', 'none', 'categories', 'football', 'free_words'];

const T = {
  en: ['Apps for your Garmin', '{n} downloads', '{n} in 7 days', 'No. 1 this week', 'Most downloaded', 'Trending',
    'Try it free', 'Try it free for {h} hours', 'Install free', 'Garmin Pay version',
    'opens the Garmin store', 'Close', 'Clear search', 'No app with “{q}”.', 'Categories', 'football soccer', 'free'],
  pt: ['Apps para o seu Garmin', '{n} downloads', '{n} em 7 dias', 'Nº 1 da semana', 'O mais baixado', 'Em alta',
    'Testar grátis', 'Testar grátis por {h} h', 'Instalar grátis', 'Versão Garmin Pay',
    'abre a loja da Garmin', 'Fechar', 'Limpar busca', 'Nenhum app com “{q}”.', 'Categorias', 'futebol', 'gratis gratuito'],
  'pt-pt': ['Apps para o seu Garmin', '{n} transferências', '{n} em 7 dias', 'N.º 1 da semana', 'A mais transferida', 'Em alta',
    'Experimentar grátis', 'Experimentar grátis por {h} h', 'Instalar grátis', 'Versão Garmin Pay',
    'abre a loja da Garmin', 'Fechar', 'Limpar pesquisa', 'Nenhuma app com “{q}”.', 'Categorias', 'futebol', 'gratis gratuito'],
  es: ['Apps para tu Garmin', '{n} descargas', '{n} en 7 días', 'N.º 1 de la semana', 'La más descargada', 'En alza',
    'Probar gratis', 'Probar gratis {h} horas', 'Instalar gratis', 'Versión Garmin Pay',
    'abre la tienda de Garmin', 'Cerrar', 'Borrar búsqueda', 'Ninguna app con “{q}”.', 'Categorías', 'futbol', 'gratis gratuito'],
  fr: ['Des apps pour votre Garmin', '{n} téléchargements', '{n} en 7 jours', 'N° 1 de la semaine', 'La plus téléchargée', 'En hausse',
    'Essayer gratuitement', 'Essayer gratuitement {h} h', 'Installer gratuitement', 'Version Garmin Pay',
    'ouvre la boutique Garmin', 'Fermer', 'Effacer la recherche', 'Aucune app avec « {q} ».', 'Catégories', 'football foot', 'gratuit gratuite'],
  it: ['App per il tuo Garmin', '{n} download', '{n} in 7 giorni', 'N. 1 della settimana', 'La più scaricata', 'In crescita',
    'Prova gratis', 'Prova gratis per {h} ore', 'Installa gratis', 'Versione Garmin Pay',
    'apre lo store Garmin', 'Chiudi', 'Cancella ricerca', 'Nessuna app con “{q}”.', 'Categorie', 'calcio', 'gratis gratuita'],
  de: ['Apps für deine Garmin', '{n} Downloads', '{n} in 7 Tagen', 'Nr. 1 der Woche', 'Am häufigsten geladen', 'Im Trend',
    'Gratis testen', '{h} Stunden gratis testen', 'Gratis laden', 'Garmin-Pay-Version',
    'öffnet den Garmin-Store', 'Schließen', 'Suche löschen', 'Keine App mit „{q}“.', 'Kategorien', 'fussball', 'gratis kostenlos'],
  nl: ['Apps voor je Garmin', '{n} downloads', '{n} in 7 dagen', 'Nr. 1 van de week', 'Meest gedownload', 'In opkomst',
    'Gratis proberen', '{h} uur gratis proberen', 'Gratis installeren', 'Garmin Pay-versie',
    'opent de Garmin-winkel', 'Sluiten', 'Zoekopdracht wissen', 'Geen app met “{q}”.', 'Categorieën', 'voetbal', 'gratis'],
  da: ['Apps til dit Garmin-ur', '{n} downloads', '{n} på 7 dage', 'Nr. 1 i denne uge', 'Mest downloadet', 'På vej frem',
    'Prøv gratis', 'Prøv gratis i {h} timer', 'Installer gratis', 'Garmin Pay-version',
    'åbner Garmins butik', 'Luk', 'Ryd søgning', 'Ingen app med “{q}”.', 'Kategorier', 'fodbold', 'gratis'],
  nb: ['Apper til din Garmin', '{n} nedlastinger', '{n} på 7 dager', 'Nr. 1 denne uken', 'Mest nedlastet', 'På vei opp',
    'Prøv gratis', 'Prøv gratis i {h} timer', 'Installer gratis', 'Garmin Pay-versjon',
    'åpner Garmin-butikken', 'Lukk', 'Tøm søket', 'Ingen app med «{q}».', 'Kategorier', 'fotball', 'gratis'],
  sv: ['Appar till din Garmin', '{n} nedladdningar', '{n} på 7 dagar', 'Nr 1 i veckan', 'Mest nedladdad', 'På väg upp',
    'Prova gratis', 'Prova gratis i {h} timmar', 'Installera gratis', 'Garmin Pay-version',
    'öppnar Garmins butik', 'Stäng', 'Rensa sökning', 'Ingen app med ”{q}”.', 'Kategorier', 'fotboll', 'gratis'],
  fi: ['Sovelluksia Garminiisi', '{n} latausta', '{n} 7 päivässä', 'Viikon ykkönen', 'Ladatuin', 'Nosteessa',
    'Kokeile ilmaiseksi', 'Kokeile ilmaiseksi {h} tuntia', 'Asenna ilmaiseksi', 'Garmin Pay -versio',
    'avaa Garminin kaupan', 'Sulje', 'Tyhjennä haku', 'Ei sovellusta haulla ”{q}”.', 'Luokat', 'jalkapallo futis', 'ilmainen'],
  pl: ['Aplikacje na Twojego Garmina', 'Pobrania: {n}', '{n} w 7 dni', 'Nr 1 tygodnia', 'Najczęściej pobierana', 'Zyskuje',
    'Wypróbuj za darmo', 'Wypróbuj za darmo przez {h} godz.', 'Zainstaluj za darmo', 'Wersja Garmin Pay',
    'otwiera sklep Garmin', 'Zamknij', 'Wyczyść wyszukiwanie', 'Brak aplikacji dla „{q}”.', 'Kategorie', 'pilka nozna', 'darmowe za darmo'],
  cs: ['Aplikace pro vaše Garmin', 'Stažení: {n}', '{n} za 7 dní', 'Č. 1 týdne', 'Nejstahovanější', 'Na vzestupu',
    'Vyzkoušet zdarma', 'Vyzkoušet {h} hodin zdarma', 'Nainstalovat zdarma', 'Verze Garmin Pay',
    'otevře obchod Garmin', 'Zavřít', 'Vymazat hledání', 'Žádná aplikace pro „{q}“.', 'Kategorie', 'fotbal', 'zdarma'],
  sk: ['Aplikácie pre vaše Garmin', 'Stiahnutia: {n}', '{n} za 7 dní', 'Č. 1 týždňa', 'Najsťahovanejšia', 'Na vzostupe',
    'Vyskúšať zadarmo', 'Vyskúšať {h} hodín zadarmo', 'Inštalovať zadarmo', 'Verzia Garmin Pay',
    'otvorí obchod Garmin', 'Zavrieť', 'Vymazať hľadanie', 'Žiadna aplikácia pre „{q}“.', 'Kategórie', 'futbal', 'zadarmo'],
  sl: ['Aplikacije za vaš Garmin', 'Prenosi: {n}', '{n} v 7 dneh', 'Št. 1 tega tedna', 'Največ prenosov', 'V porastu',
    'Preizkusi brezplačno', 'Preizkusi {h} ur brezplačno', 'Namesti brezplačno', 'Različica Garmin Pay',
    'odpre trgovino Garmin', 'Zapri', 'Počisti iskanje', 'Ni aplikacije za »{q}«.', 'Kategorije', 'nogomet', 'brezplacno'],
  hr: ['Aplikacije za vaš Garmin', 'Preuzimanja: {n}', '{n} u 7 dana', 'Br. 1 tjedna', 'Najviše preuzimanja', 'U porastu',
    'Isprobaj besplatno', 'Isprobaj besplatno {h} sata', 'Instaliraj besplatno', 'Verzija Garmin Pay',
    'otvara Garminovu trgovinu', 'Zatvori', 'Očisti pretragu', 'Nema aplikacije za „{q}”.', 'Kategorije', 'nogomet', 'besplatno'],
  hu: ['Alkalmazások a Garminodra', '{n} letöltés', '{n} 7 nap alatt', 'A hét első helyezettje', 'A legtöbbet letöltött', 'Felkapott',
    'Kipróbálom ingyen', 'Kipróbálom {h} órán át ingyen', 'Telepítés ingyen', 'Garmin Pay verzió',
    'megnyitja a Garmin áruházát', 'Bezárás', 'Keresés törlése', 'Nincs alkalmazás erre: „{q}”.', 'Kategóriák', 'foci futball labdarugas', 'ingyenes ingyen'],
  el: ['Εφαρμογές για το Garmin σας', 'Λήψεις: {n}', '{n} σε 7 ημέρες', 'Νο 1 της εβδομάδας', 'Με τις περισσότερες λήψεις', 'Σε άνοδο',
    'Δωρεάν δοκιμή', 'Δωρεάν δοκιμή για {h} ώρες', 'Δωρεάν εγκατάσταση', 'Έκδοση Garmin Pay',
    'ανοίγει το κατάστημα Garmin', 'Κλείσιμο', 'Καθαρισμός αναζήτησης', 'Καμία εφαρμογή με «{q}».', 'Κατηγορίες', 'ποδοσφαιρο', 'δωρεαν'],
  ru: ['Приложения для вашего Garmin', 'Загрузки: {n}', '{n} за 7 дней', '№ 1 за неделю', 'Больше всего загрузок', 'Набирает ход',
    'Попробовать бесплатно', 'Попробовать бесплатно {h} часа', 'Установить бесплатно', 'Версия Garmin Pay',
    'открывает магазин Garmin', 'Закрыть', 'Очистить поиск', 'Нет приложений по запросу «{q}».', 'Категории', 'футбол', 'бесплатно бесплатные'],
  ja: ['あなたの Garmin のためのアプリ', '{n} ダウンロード', '7日間で {n}', '今週の1位', '最多ダウンロード', '人気上昇中',
    '無料で試す', '{h}時間無料で試す', '無料でインストール', 'Garmin Pay 版',
    'Garmin のストアを開く', '閉じる', '検索をクリア', '「{q}」に一致するアプリはありません。', 'カテゴリ', 'サッカー', '無料'],
  ko: ['내 Garmin을 위한 앱', '다운로드 {n}', '7일간 {n}', '이번 주 1위', '최다 다운로드', '인기 상승',
    '무료로 체험하기', '{h}시간 무료로 체험하기', '무료로 설치하기', 'Garmin Pay 버전',
    'Garmin 스토어 열기', '닫기', '검색 지우기', '“{q}”에 맞는 앱이 없습니다.', '카테고리', '축구', '무료'],
  'zh-cn': ['适合你的 Garmin 的应用', '{n} 次下载', '7 天 {n}', '本周第 1', '下载最多', '热度上升',
    '免费试用', '免费试用 {h} 小时', '免费安装', 'Garmin Pay 版',
    '打开 Garmin 商店', '关闭', '清除搜索', '没有找到“{q}”相关的应用。', '分类', '足球', '免费'],
  'zh-tw': ['適合你的 Garmin 的應用程式', '{n} 次下載', '7 天 {n}', '本週第 1', '下載最多', '人氣上升',
    '免費試用', '免費試用 {h} 小時', '免費安裝', 'Garmin Pay 版',
    '開啟 Garmin 商店', '關閉', '清除搜尋', '找不到與「{q}」相關的應用程式。', '分類', '足球', '免費'],
  th: ['แอปสำหรับ Garmin ของคุณ', 'ดาวน์โหลด {n}', '{n} ใน 7 วัน', 'อันดับ 1 ของสัปดาห์', 'ดาวน์โหลดมากที่สุด', 'กำลังมาแรง',
    'ทดลองใช้ฟรี', 'ทดลองใช้ฟรี {h} ชั่วโมง', 'ติดตั้งฟรี', 'เวอร์ชัน Garmin Pay',
    'เปิดร้านค้าของ Garmin', 'ปิด', 'ล้างการค้นหา', 'ไม่พบแอปที่มี “{q}”', 'หมวดหมู่', 'ฟุตบอล', 'ฟรี'],
  he: ['אפליקציות ל־Garmin שלך', 'הורדות: {n}', '{n} ב־7 ימים', 'מקום 1 השבוע', 'הכי הרבה הורדות', 'במגמת עלייה',
    'ניסיון חינם', 'ניסיון חינם ל־{h} שעות', 'התקנה חינם', 'גרסת Garmin Pay',
    'פותח את החנות של Garmin', 'סגירה', 'ניקוי החיפוש', 'אין אפליקציה עם "{q}".', 'קטגוריות', 'כדורגל', 'חינם'],
  id: ['Aplikasi untuk Garmin Anda', '{n} unduhan', '{n} dalam 7 hari', 'No. 1 minggu ini', 'Paling banyak diunduh', 'Sedang naik',
    'Coba gratis', 'Coba gratis {h} jam', 'Pasang gratis', 'Versi Garmin Pay',
    'membuka toko Garmin', 'Tutup', 'Hapus pencarian', 'Tidak ada aplikasi dengan “{q}”.', 'Kategori', 'sepak bola', 'gratis'],
  ms: ['Aplikasi untuk Garmin anda', '{n} muat turun', '{n} dalam 7 hari', 'No. 1 minggu ini', 'Paling banyak dimuat turun', 'Semakin popular',
    'Cuba percuma', 'Cuba percuma {h} jam', 'Pasang percuma', 'Versi Garmin Pay',
    'membuka kedai Garmin', 'Tutup', 'Kosongkan carian', 'Tiada aplikasi dengan “{q}”.', 'Kategori', 'bola sepak', 'percuma']
};

/* Section names: the current site's, except where it uses a singular. */
const SECTIONS = { pt: { watch: 'Mostradores', data: 'Campos de dados' } };

module.exports = { KEYS, T, SECTIONS };
