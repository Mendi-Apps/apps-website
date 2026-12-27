/* The words of /faq/ms/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Soalan lazim',
    description: 'Cara menggunakan aplikasi Garmin daripada M. Mendelson, langkah demi langkah dan bergambar.'
  },
  top: { pick: 'Pilih soalan, dan jawapannya akan terus dipaparkan di bawahnya.' },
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
  },
  'split-pacer-pro': {
    title: 'Bagaimanakah cara menggunakan Split Pacer Pro?',
    intro: 'Tetapkan masa sasaran untuk penamat dan sehingga 4 sasaran antara di sepanjang laluan. Skrin menunjukkan pace yang diperlukan untuk sasaran seterusnya, dan anggaran masa tamat anda. Kehilangan masa semasa mendaki bukit? Semuanya dikira semula serta-merta.',
    sports: 'Bukan untuk larian sahaja. Split Pacer Pro berfungsi dalam semua aktiviti yang mengukur jarak, seperti berbasikal, berjalan kaki atau mendaki, dengan pace atau kelajuan pada skrin.',
    race: {
      label: 'Contoh: 10 km dalam masa 50:00, dengan sasaran antara di km 3 dan km 6',
      alt: 'Jam tangan dengan Split Pacer Pro pada 4.5 km, antara sasaran km 3 dengan km 6. Anggaran masa di km 6 ialah 30:30, +0:30 dipaparkan dengan warna merah, dan pace yang diperlukan ialah 4:45 setiap km. Di bawahnya, penamat: 50:50, ketinggalan 50 saat.',
      says: [
        'Anda bermula dengan laju, 4:55 setiap km.',
        'Sasaran antara yang pertama, 15 saat di hadapan. Segmen seterusnya muncul sendiri.',
        'Laluan mendaki memperlahankan anda kepada 5:25. Kelebihan anda habis dan anda mula ketinggalan.',
        'Habis mendaki bukit, ketinggalan 1 minit. Hingga ke penamat, anda kini perlukan 4:45 setiap km.',
        'Semasa menuruni bukit, anda berlari pada 4:40 dan jurangnya semakin kecil.',
        'Sudah hijau: anda kembali menepati sasaran.',
        'Tamat dalam 49:40, 20 saat lebih awal daripada sasaran. Keputusan anda kekal pada skrin.'
      ]
    },
    steps: {
      title: 'Sedia dalam 5 langkah',
      install: {
        title: 'Pasang',
        text: 'Kedua-dua butang membuka kedai Connect IQ dan memberikan Split Pacer Pro yang sama. Versi percubaan percuma tersedia untuk lebih sedikit jam tangan, jadi jika jam tangan anda tiada di situ, gunakan butang yang satu lagi. Selepas itu, tunggu jam tangan selesai disegerakkan.',
        alt: 'Aplikasi dihantar dari telefon ke jam tangan.'
      },
      goal: {
        title: 'Tetapkan sasaran akhir',
        text: 'Pada telefon, buka Split Pacer Pro dalam aplikasi Connect IQ dan ketik <b>Tetapan</b>. Sasaran akhir berada di bahagian paling atas. Jarak diisi dalam meter walaupun jam tangan anda memaparkan jarak dalam batu, jadi 10 km ialah 10000. Masa diisi dalam jam, minit dan saat.',
        alt: 'Tetapan pada telefon: jarak akhir 10000, 0 jam, 50 minit dan 0 saat.'
      },
      splits: {
        title: 'Tambah sasaran antara',
        text: 'Di bawahnya, pilih bilangan sasaran antara yang anda mahu (dalam aplikasi dipanggil “split”), kemudian isikan jarak dan masa bagi setiap satu, daripada yang paling dekat hingga yang paling jauh. Kedua-duanya dikira dari garisan mula: 3 km pada 15:00, 6 km pada 30:00.',
        note: 'Sesetengah jam tangan membenarkan paling banyak 2 sasaran antara. Lebih suka mengisi pace berbanding masa? Kebanyakan jam tangan ada pilihan ini: isikan pace purata anda dari garisan mula, setiap km. Di hujung senarai, anda boleh menukar paparan daripada pace kepada kelajuan.',
        alt: 'Tetapan pada telefon: 2 sasaran antara, 3000 meter dalam 15 minit dan 6000 meter dalam 30 minit.'
      },
      add: {
        title: 'Berikan Split Pacer Pro skrinnya sendiri',
        text: 'Pada jam tangan, pilih aktiviti yang anda mahu, contohnya larian (Run), dan tambah skrin data khas untuk Split Pacer Pro dengan satu medan sahaja:',
        note: 'Ulangi langkah ini bagi setiap aktiviti yang anda mahu gunakan dengan Split Pacer Pro. Nama menu di sini dalam bahasa Inggeris dan berbeza sedikit mengikut jam tangan. Pada Instinct 2, pilih susun atur dengan dua medan.',
        alt: 'Menu jam tangan satu demi satu, hingga ke Split Pacer Pro.'
      },
      go: {
        title: 'Mula',
        text: 'Mulakan aktiviti anda, tatal ke skrin Split Pacer Pro dan ikut pace yang diminta. Apabila satu segmen selesai, keputusannya berpindah ke bahagian atas skrin dan segmen seterusnya muncul sendiri.',
        note: 'Bagi kebanyakan jam tangan, masa anda di setiap sasaran antara boleh dilihat kemudian dalam Garmin Connect.',
        alt: 'Jam tangan menatal ke Split Pacer Pro. Di km 3, segmen pertama selesai dalam 14:45 dan segmen hingga km 6 muncul.'
      }
    },
    parts: {
      title: 'Maksud setiap nombor',
      alt: 'Skrin Split Pacer Pro pada 4.5 km dalam contoh.',
      seg: ['Segmen semasa', 'Tempat segmen ini bermula dan berakhir.'],
      last: ['Sasaran antara yang terakhir', 'Jaraknya, masa anda di titik itu dan bezanya daripada rancangan.'],
      gap: ['Di hadapan atau ketinggalan', 'Anggaran beza daripada rancangan di hujung segmen ini. Hijau dengan − bermaksud di hadapan, merah dengan + bermaksud ketinggalan.'],
      need: ['Pace yang diperlukan', 'Dari sini hingga hujung segmen ini. Inilah yang perlu anda ikut. Jika -- dipaparkan, masa yang anda tetapkan untuk segmen ini sudah tamat.'],
      now: ['Pace anda sekarang', 'Hijau apabila mencukupi, merah apabila terlalu perlahan.'],
      eta: ['Masa anda di hujung segmen', 'Jumlah masa apabila anda tiba di situ, jika pace purata dikekalkan.'],
      time: ['Masa', 'Masa anda setakat ini.'],
      dist: ['Jarak', 'Jarak yang telah anda lalui. Bar ini penuh di hujung segmen.'],
      hr: ['Lengkok berwarna', 'Kadar denyutan jantung anda dan zonnya, pada jam tangan bulat dengan skrin berwarna. Anda boleh mematikannya dalam tetapan.'],
      finish: ['Penamat', 'Di kiri, jarak dan pace yang diperlukan untuk mencapai sasaran akhir. Di kanan, anggaran sejauh mana anda di hadapan atau ketinggalan, dan masa tamat anda. Selepas sasaran antara yang terakhir, penamat mengambil tempat utama pada skrin.'],
      note: 'Sesetengah jam tangan, contohnya yang tidak mempunyai skrin berwarna, memaparkan lebih sedikit nombor. Di situ, lihat sahaja tandanya: − bermaksud di hadapan, + bermaksud ketinggalan.'
    }
  }
};
