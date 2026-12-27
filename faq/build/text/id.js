/* The words of /faq/id/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Pertanyaan umum',
    description: 'Cara menggunakan aplikasi Garmin dari M. Mendelson, langkah demi langkah dan disertai gambar.'
  },
  top: { pick: 'Pilih pertanyaan, dan jawabannya langsung terbuka di bawahnya.' },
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
  },
  'split-pacer-pro': {
    title: 'Bagaimana cara menggunakan Split Pacer Pro?',
    intro: 'Tentukan target waktu finis dan hingga 4 target antara di sepanjang rute. Layar menampilkan pace yang dibutuhkan untuk target berikutnya, dan perkiraan waktu finis Anda. Kehilangan waktu di tanjakan? Semuanya langsung dihitung ulang.',
    sports: 'Bukan hanya untuk lari. Split Pacer Pro bisa dipakai di semua aktivitas yang mengukur jarak, seperti bersepeda, jalan kaki, atau mendaki, dengan pace atau kecepatan di layar.',
    race: {
      label: 'Contoh: 10 km dalam 50:00, dengan target antara di km 3 dan km 6',
      alt: 'Jam tangan dengan Split Pacer Pro di 4,5 km, di antara target km 3 dan km 6. Perkiraan waktu di km 6 adalah 30:30, muncul +0:30 berwarna merah, dan pace yang dibutuhkan 4:45 per km. Di bawahnya, finis: 50:50, tertinggal 50 detik.',
      says: [
        'Anda mulai dengan cepat, 4:55 per km.',
        'Target antara pertama, unggul 15 detik. Segmen berikutnya muncul sendiri.',
        'Di tanjakan, pace Anda turun ke 5:25. Keunggulan habis dan Anda mulai tertinggal.',
        'Akhir tanjakan, tertinggal 1 menit. Sampai finis, kini dibutuhkan 4:45 per km.',
        'Di turunan Anda berlari dengan 4:40, dan ketertinggalan makin kecil.',
        'Sudah hijau: Anda kembali sesuai target.',
        'Selesai dalam 49:40, 20 detik lebih cepat dari target. Hasilnya tetap ada di layar.'
      ]
    },
    steps: {
      title: 'Siap dalam 5 langkah',
      install: {
        title: 'Pasang',
        text: 'Kedua tombol membuka toko Connect IQ dan memberi Anda Split Pacer Pro yang sama. Versi uji coba gratis tersedia untuk lebih sedikit jam tangan, jadi jika jam tangan Anda tidak ada di sana, gunakan tombol yang satunya. Setelah itu, tunggu sampai jam tangan selesai sinkronisasi.',
        alt: 'Aplikasi berpindah dari ponsel ke jam tangan.'
      },
      goal: {
        title: 'Atur target akhir',
        text: 'Di ponsel, buka Split Pacer Pro di aplikasi Connect IQ, lalu ketuk <b>Pengaturan</b>. Target akhir ada di urutan pertama. Jarak diisi dalam meter, meskipun jam tangan Anda menampilkan mil, jadi 10 km ditulis 10000. Waktu diisi dalam jam, menit, dan detik.',
        alt: 'Pengaturan di ponsel: jarak akhir 10000, 0 jam, 50 menit, dan 0 detik.'
      },
      splits: {
        title: 'Tambahkan target antara',
        text: 'Di bawahnya, pilih jumlah target antara yang Anda inginkan (di aplikasi disebut “split”), lalu isi jarak dan waktu masing-masing, dari yang terdekat sampai yang terjauh. Keduanya dihitung dari garis start: 3 km pada 15:00, 6 km pada 30:00.',
        note: 'Di beberapa jam tangan, maksimal 2 target antara. Lebih suka mengisi pace daripada waktu? Di sebagian besar jam tangan bisa: isinya pace rata-rata Anda dari start, per km. Di akhir daftar, Anda bisa mengganti tampilan pace dengan kecepatan.',
        alt: 'Pengaturan di ponsel: 2 target antara, 3000 meter dalam 15 menit dan 6000 meter dalam 30 menit.'
      },
      add: {
        title: 'Beri Split Pacer Pro layar sendiri',
        text: 'Di jam tangan, pilih aktivitas yang Anda inginkan, misalnya Lari, lalu tambahkan layar data khusus untuk Split Pacer Pro dengan satu bidang saja:',
        note: 'Lakukan hal yang sama di setiap aktivitas yang akan memakai Split Pacer Pro. Nama menu sedikit berbeda di tiap jam tangan. Di Instinct 2, pilih tata letak dengan dua bidang.',
        alt: 'Menu jam tangan satu per satu, sampai ke Split Pacer Pro.'
      },
      go: {
        title: 'Mulai',
        text: 'Mulai aktivitas Anda, gulir ke layar Split Pacer Pro, dan ikuti pace yang diminta. Saat satu segmen selesai, hasilnya pindah ke bagian atas layar dan segmen berikutnya muncul sendiri.',
        note: 'Pada sebagian besar jam tangan, waktu Anda di setiap target antara juga bisa dilihat nanti di Garmin Connect.',
        alt: 'Jam tangan bergulir ke Split Pacer Pro. Di km 3, segmen pertama selesai dalam 14:45 dan segmen sampai km 6 muncul.'
      }
    },
    parts: {
      title: 'Arti setiap angka',
      alt: 'Layar Split Pacer Pro di 4,5 km pada contoh.',
      seg: ['Segmen saat ini', 'Di mana mulainya dan di mana berakhirnya.'],
      last: ['Target antara terakhir', 'Jaraknya, waktu Anda di titik itu, dan selisihnya dari rencana.'],
      gap: ['Unggul atau tertinggal', 'Perkiraan selisih dari rencana di akhir segmen ini. Hijau dengan − berarti unggul, merah dengan + berarti tertinggal.'],
      need: ['Pace yang dibutuhkan', 'Dari sini sampai akhir segmen ini. Inilah yang perlu Anda ikuti. Jika yang muncul --, waktu yang Anda tentukan untuk segmen ini sudah habis.'],
      now: ['Pace Anda saat ini', 'Hijau jika sudah cukup, merah jika terlalu lambat.'],
      eta: ['Waktu Anda di akhir segmen', 'Total waktu saat Anda tiba di sana, jika pace rata-rata dipertahankan.'],
      time: ['Waktu', 'Waktu Anda sejauh ini.'],
      dist: ['Jarak', 'Jarak yang sudah Anda tempuh. Bilahnya terisi penuh di akhir segmen.'],
      hr: ['Busur berwarna', 'Detak jantung Anda dan zonanya, di jam tangan bulat dengan layar berwarna. Bisa dimatikan di pengaturan.'],
      finish: ['Finis', 'Di kiri, jarak dan pace yang dibutuhkan untuk mencapai target akhir. Di kanan, perkiraan unggul atau tertinggalnya dan waktu akhir Anda. Setelah target antara terakhir, finis menempati posisi utama di layar.'],
      note: 'Beberapa jam tangan, misalnya yang layarnya tidak berwarna, menampilkan lebih sedikit angka. Di sana, cukup lihat tandanya: − berarti unggul, + berarti tertinggal.'
    }
  }
};
