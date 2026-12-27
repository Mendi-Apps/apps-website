/* The words of /faq/ms/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Soalan lazim',
    description: 'Cara menggunakan aplikasi Garmin daripada M. Mendelson, langkah demi langkah dan bergambar.'
  },
  controls: { play: 'Mainkan', pause: 'Jeda', again: 'Mula semula', distance: 'Jarak yang telah dilalui' },
  pacer: {
    title: 'Bagaimanakah cara menggunakan Pacer Data Field?',
    intro: 'Masukkan jarak dan masa sasaran anda, dan Pacer akan menunjukkan pace yang diperlukan untuk mencapainya. Permulaan perlahan? Pace dikira semula serta-merta.',
    sports: 'Bukan untuk larian sahaja. Pacer berfungsi dalam semua aktiviti yang mengukur jarak, seperti berbasikal, berjalan kaki atau mendaki, dengan pace atau kelajuan pada skrin.',
    race: {
      label: 'Contoh: larian 10 km dalam masa 50:00',
      alt: 'Jam tangan dengan Pacer di km 5, pada 26:00. Anggaran masa tamat ialah 52:00, +2:00 dipaparkan dengan warna merah, dan pace yang diperlukan ialah 4:48 setiap km.',
      says: [
        'Anda bermula dengan santai, 5:12 setiap km.',
        'Separuh jarak dalam 26:00. Dengan 4:48 setiap km dari sini, sasaran masih boleh dicapai.',
        'Anda melajukan larian kepada 4:40 dan jurangnya semakin kecil.',
        'Sudah hijau: anda kembali menepati sasaran.',
        'Teruskan, dan anda akan tamat lebih awal daripada sasaran.',
        'Tamat dalam 49:20, 40 saat lebih awal daripada sasaran. Keputusan anda kekal pada skrin.'
      ]
    },
    steps: {
      title: 'Sedia dalam 4 langkah',
      install: {
        title: 'Pasang',
        text: 'Kedua-dua butang membuka kedai Connect IQ dan memberikan Pacer yang sama, jadi pilih yang mana anda suka. Selepas itu, tunggu jam tangan selesai disegerakkan.',
        trial: 'Percuma selama {h} jam. Selepas itu, terpulang kepada anda.',
        buy: 'Melalui pembayaran rasmi Garmin.',
        alt: 'Aplikasi dihantar dari telefon ke jam tangan.'
      },
      goal: {
        title: 'Tetapkan sasaran anda',
        text: 'Pada telefon, buka Pacer dalam aplikasi Connect IQ dan ketik <b>Tetapan</b>. Jarak diisi dalam meter, jadi 10 km ialah 10000. Masa diisi dalam jam, minit dan saat. Di situ juga anda boleh bertukar daripada pace kepada kelajuan.',
        alt: 'Tetapan pada telefon: jarak sasaran 10000, 0 jam, 50 minit dan 0 saat.'
      },
      add: {
        title: 'Berikan Pacer skrinnya sendiri',
        text: 'Pada jam tangan, pilih aktiviti yang anda mahu, contohnya larian (Run), dan tambah skrin data khas untuk Pacer dengan satu medan sahaja:',
        path: { hold: 'Tekan dan tahan MENU', run: 'Run', settings: 'Run Settings', one: '1 field', iq: 'Connect IQ Fields' },
        note: 'Ulangi langkah ini bagi setiap aktiviti yang anda mahu gunakan dengan Pacer. Nama menu di sini dalam bahasa Inggeris dan berbeza sedikit mengikut jam tangan. Pada Instinct 2, pilih susun atur dengan dua medan.',
        alt: 'Menu jam tangan satu demi satu, hingga ke Pacer Data Field.'
      },
      go: {
        title: 'Mula',
        text: 'Mulakan aktiviti anda dan tatal ke skrin Pacer. Kemudian, ikut sahaja pace yang diminta.',
        alt: 'Jam tangan menatal dari skrin data lain ke skrin Pacer.'
      }
    },
    parts: {
      title: 'Maksud setiap nombor',
      alt: 'Skrin Pacer di km 5 dalam contoh.',
      dist: ['Jarak', 'Jarak yang telah anda lalui.'],
      own: ['Pace anda', 'Bersilih ganti antara pace purata ({avg}) dengan pace semasa ({now}).'],
      left: ['Baki', 'Jarak yang tinggal dan masa tamat anda jika pace purata dikekalkan.'],
      need: ['Pace yang diperlukan', 'Dari sini hingga tamat. Inilah yang perlu anda ikut.'],
      gap: ['Di hadapan atau di belakang', 'Anggaran beza daripada masa sasaran apabila tamat. Hijau dengan − bermaksud di hadapan, merah dengan + bermaksud di belakang.'],
      time: ['Masa', 'Masa anda setakat ini.'],
      hr: ['Lengkok berwarna', 'Kadar denyutan jantung anda dan zonnya, pada jam tangan bulat dengan skrin berwarna. Anda boleh mematikannya dalam tetapan.']
    }
  }
};
