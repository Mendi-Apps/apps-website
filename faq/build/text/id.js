/* The words of /faq/id/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Pertanyaan umum',
    description: 'Cara menggunakan aplikasi Garmin dari M. Mendelson, langkah demi langkah dan disertai gambar.'
  },
  controls: { play: 'Putar', pause: 'Jeda', again: 'Ulangi dari awal', distance: 'Jarak yang sudah ditempuh' },
  pacer: {
    title: 'Bagaimana cara menggunakan Pacer Data Field?',
    intro: 'Masukkan jarak dan target waktu Anda, lalu Pacer menampilkan pace yang dibutuhkan untuk mencapainya. Awalnya terlalu pelan? Pace langsung dihitung ulang.',
    sports: 'Bukan hanya untuk lari. Pacer bisa dipakai di semua aktivitas yang mengukur jarak, seperti bersepeda, jalan kaki, atau mendaki, dengan pace atau kecepatan di layar.',
    race: {
      label: 'Contoh: lari 10 km dalam 50:00',
      alt: 'Jam tangan dengan Pacer di km 5, pada 26:00. Perkiraan waktu akhirnya 52:00, muncul +2:00 berwarna merah, dan pace yang dibutuhkan 4:48 per km.',
      says: [
        'Anda mulai dengan santai, 5:12 per km.',
        'Setengah jarak dalam 26:00. Dengan 4:48 per km mulai dari sini, target masih bisa dicapai.',
        'Anda mempercepat ke 4:40, dan ketertinggalan makin kecil.',
        'Sudah hijau: Anda kembali sesuai target.',
        'Pertahankan, dan Anda akan selesai lebih cepat dari target.',
        'Selesai dalam 49:20, 40 detik lebih cepat dari target. Hasilnya tetap ada di layar.'
      ]
    },
    steps: {
      title: 'Siap dalam 4 langkah',
      install: {
        title: 'Pasang',
        text: 'Kedua tombol membuka toko Connect IQ dan memberi Anda Pacer yang sama, jadi pilih yang Anda suka. Setelah itu, tunggu sampai jam tangan selesai sinkronisasi.',
        trial: 'Gratis {h} jam. Setelah itu, Anda yang memutuskan.',
        buy: 'Melalui pembayaran resmi Garmin.',
        alt: 'Aplikasi berpindah dari ponsel ke jam tangan.'
      },
      goal: {
        title: 'Atur target Anda',
        text: 'Di ponsel, buka Pacer di aplikasi Connect IQ, lalu ketuk <b>Pengaturan</b>. Jarak diisi dalam meter, jadi 10 km ditulis 10000. Waktu diisi dalam jam, menit, dan detik. Di sana Anda juga bisa mengganti pace dengan kecepatan.',
        alt: 'Pengaturan di ponsel: target jarak 10000, 0 jam, 50 menit, dan 0 detik.'
      },
      add: {
        title: 'Beri Pacer layar sendiri',
        text: 'Di jam tangan, pilih aktivitas yang Anda inginkan, misalnya Lari, lalu tambahkan layar data khusus untuk Pacer dengan satu bidang saja:',
        path: { hold: 'Tahan MENU', run: 'Lari', settings: 'Pengaturan Lari', one: '1 bidang', iq: 'Bidang Connect IQ' },
        note: 'Lakukan hal yang sama di setiap aktivitas yang akan memakai Pacer. Nama menu sedikit berbeda di tiap jam tangan. Di Instinct 2, pilih tata letak dengan dua bidang.',
        alt: 'Menu jam tangan satu per satu, sampai ke Pacer Data Field.'
      },
      go: {
        title: 'Mulai',
        text: 'Mulai aktivitas Anda dan gulir ke layar Pacer. Setelah itu, cukup ikuti pace yang diminta.',
        alt: 'Jam tangan bergulir dari layar data lain ke layar Pacer.'
      }
    },
    parts: {
      title: 'Arti setiap angka',
      alt: 'Layar Pacer di km 5 pada contoh.',
      dist: ['Jarak', 'Jarak yang sudah Anda tempuh.'],
      own: ['Pace Anda', 'Bergantian antara pace rata-rata ({avg}) dan pace saat ini ({now}).'],
      left: ['Sisa', 'Jarak yang tersisa dan waktu akhir Anda jika pace rata-rata dipertahankan.'],
      need: ['Pace yang dibutuhkan', 'Dari sini sampai selesai. Inilah yang perlu Anda ikuti.'],
      gap: ['Unggul atau tertinggal', 'Perkiraan selisih dari target waktu saat selesai. Hijau dengan − berarti unggul, merah dengan + berarti tertinggal.'],
      time: ['Waktu', 'Waktu Anda sejauh ini.'],
      hr: ['Busur berwarna', 'Detak jantung Anda dan zonanya, di jam tangan bulat dengan layar berwarna. Bisa dimatikan di pengaturan.']
    }
  }
};
