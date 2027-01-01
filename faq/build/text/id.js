/* The words of /faq/id/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Pertanyaan umum',
    description: 'Cara menggunakan aplikasi Garmin dari M. Mendelson, langkah demi langkah dan disertai gambar.'
  },
  top: { pick: 'Pilih pertanyaan, dan jawabannya langsung terbuka di bawahnya.' },
  controls: { play: 'Putar', pause: 'Jeda', again: 'Ulangi dari awal', distance: 'Jarak yang sudah ditempuh' },
  groups: { apps: 'Semua aplikasi', 'watch-faces': 'Tampilan jam', 'data-fields': 'Bidang data' },
  general: {
    'not-showing': {
      title: 'Saya sudah memasang aplikasi, tetapi tidak muncul di jam tangan. Apa yang harus dilakukan?',
      has: 'Tampilan jam, bidang data, dan “IQ!” di layar',
      intro: 'Setelah dipasang, aplikasi tidak langsung muncul di layar. Aplikasi harus sampai dulu ke jam tangan, lalu Anda memilih di mana akan memakainya.',
      cards: {
        sync: {
          title: 'Apakah aplikasinya sudah sampai ke jam tangan?',
          text: 'Aplikasi menunggu sinkronisasi berikutnya. Dekatkan jam tangan ke ponsel, buka aplikasi Connect IQ, ketuk jam tangan Anda, lalu buka daftar tampilan jam atau bidang data. Aplikasi Anda seharusnya ada di daftar itu.',
          note: 'Punya lebih dari satu jam tangan? Pastikan yang dipilih di sana sudah benar.',
          alt: 'Aplikasi terpasang di ponsel. Lalu jam tangan melakukan sinkronisasi, dan aplikasinya ada di sana.'
        },
        face: {
          title: 'Tampilan jam: pilih dulu',
          text: 'Tampilan jam baru muncul setelah Anda memilihnya di jam tangan. Contohnya dengan Route Silhouette:',
          note: 'Beberapa jam tangan hanya bisa menyimpan sedikit tampilan jam, jadi mungkin Anda perlu menghapus satu dulu.',
          alt: 'Di jam tangan: tahan MENU, buka “Tampilan Jam”, gulir ke Route Silhouette, lalu pilih “Terapkan”.'
        },
        field: {
          title: 'Bidang data: tambahkan ke layar',
          text: 'Bidang data bukan aplikasi yang Anda buka sendiri. Tempatnya di dalam aktivitas, di layar yang Anda tambahkan. Contohnya dengan Pacer:',
          note: 'Garmin mengizinkan hingga 2 bidang data Connect IQ sekaligus.',
          alt: 'Di jam tangan: tahan MENU, buka pengaturan sebuah aktivitas, tambahkan layar data dengan 1 bidang, lalu pilih Pacer.'
        },
        iq: {
          title: 'Yang muncul “IQ!”',
          text: 'Garmin menampilkan tanda ini saat jam tangan menunggu pembaruan, atau saat ada masalah dengan aplikasinya. Perbarui jam tangan Anda. Jika masih muncul, hapus aplikasi itu di aplikasi Connect IQ, sinkronkan, pasang lagi, lalu sinkronkan sekali lagi.',
          note: 'Muncul lagi? Beri tahu saya: buka halaman aplikasinya di toko Connect IQ, pilih opsi untuk melaporkan masalah, dan sebutkan jam tangan yang Anda pakai.',
          alt: 'Jam tangan menampilkan “IQ!”. Setelah pembaruan, tampilan jamnya muncul.'
        }
      },
      list: {
        empty: ['Sudah muncul, tetapi tanpa rute atau tanpa pertandingan', 'Jam tangan Anda belum terhubung ke Strava, atau tim Anda belum dipilih. Lihat [solusi untuk Route Silhouette](#route-silhouette-trouble) atau [langkah untuk Football Matches](#football-matches-code).'],
        asks: ['Sudah muncul, tetapi meminta kode dari kzl.io', 'Masa uji coba gratis sudah habis. Lihat [cara mengatasi masalah pembelian atau uji coba](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Bagaimana cara mengubah tampilan dan opsi aplikasi?',
      has: 'Di ponsel, atau langsung di jam tangan',
      intro: 'Di ponsel selalu bisa. Untuk tampilan jam, di sebagian besar jam tangan Anda juga bisa mengubahnya langsung di jam tangan.',
      start: 'START',
      customize: 'Ikon penggeser',
      cards: {
        phone: {
          title: 'Di ponsel',
          text: 'Di aplikasi Connect IQ, ketuk jam tangan Anda, lalu buka daftar tampilan jam atau bidang data. Pilih aplikasinya, ketuk <b>Pengaturan</b>, ubah sesuka Anda, lalu simpan.',
          alt: 'Di ponsel, warna rute berubah dari merah ke putih. Lalu warnanya berubah juga di jam tangan.'
        },
        watch: {
          title: 'Langsung di jam tangan',
          text: 'Hanya untuk tampilan jam, di sebagian besar jam tangan:',
          note: 'Jika opsi itu tidak ada di jam tangan Anda, gunakan ponsel.',
          alt: 'Di jam tangan: tahan MENU, buka “Tampilan Jam”, tekan START, pilih ikon penggeser, lalu ubah warna rute menjadi putih.'
        }
      },
      list: {
        same: ['Sudah saya ubah, tetapi tidak ada yang terjadi', 'Simpan perubahan sebelum keluar dari pengaturan, dan dekatkan ponsel ke jam tangan. Untuk bidang data, perubahan berlaku saat Anda membuka aktivitas berikutnya.'],
        each: ['Apa fungsi setiap opsi?', 'Penjelasannya satu per satu ada di akhir jawaban setiap aplikasi:']
      }
    },
    'trial-or-not': {
      title: 'Tombol toko mana yang harus saya pilih, “{try}” atau “{gpay}”?',
      has: 'Dengan uji coba gratis (Kiezel Pay) atau tanpa uji coba (Garmin Pay)',
      intro: 'Aplikasinya sama saja, dan Anda hanya membayar sekali, tanpa langganan. Bedanya hanya siapa yang mengurus pembayaran: Kiezel Pay atau Garmin.',
      list: {
        trial: ['Uji coba gratis', '{h} jam. Setelah itu, Anda yang memutuskan.', 'Tidak ada. Anda membayar, dan aplikasinya jadi milik Anda.'],
        where: ['Tempat membayar', 'Di [kzl.io/code](https://kzl.io/code), lewat ponsel atau komputer. Masukkan kode yang muncul di jam tangan Anda.', 'Langsung di toko Connect IQ, dengan akun Garmin Anda.'],
        ways: ['Cara membayar', 'Kartu dan PayPal, serta cara lain yang tergantung negara Anda. Pilihannya lebih banyak di sini.', 'Visa, Mastercard, American Express, dan Discover, di negara tempat Garmin menjual aplikasi.'],
        memory: ['Jam tangan dengan memori kecil', 'Di dalam aplikasi ada juga bagian yang mengurus lisensi Anda, dan itu memakan memori. Karena itu, di jam tangan ini aplikasinya bisa sedikit lebih sederhana, atau tidak tersedia dengan cara ini.', 'Lisensi diurus oleh toko, jadi seluruh memori bisa dipakai aplikasi. Karena itu, jam tangan yang didukung sedikit lebih banyak.'],
        again: ['Memasang lagi', 'Anda tidak membayar dua kali. Buka kuncinya di [kzl.io/unlock](https://kzl.io/unlock), dengan email yang Anda pakai saat membayar.', 'Anda tidak membayar dua kali. Berlaku di semua jam tangan yang kompatibel di akun Garmin Anda.'],
        back: ['Pengembalian uang', 'Dalam 30 hari, lewat [layanan bantuan Kiezel Pay](https://kiezelpay.com/contact).', 'Dalam 48 jam, di aplikasi Connect IQ.']
      },
      notes: [
        'Garmin Pay juga nama dompet digital untuk membayar di toko dengan menempelkan jam tangan. Anda tidak perlu mengaktifkannya di jam tangan untuk membeli aplikasi.',
        'Masih ragu? Pilih yang paling cocok untuk Anda, karena aplikasinya sama. Jika jam tangan Anda tidak ada di salah satu halaman, coba yang satunya. Dan jika Anda sudah membelinya, lihat [cara mengatasi masalah pembelian atau uji coba](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Bagaimana cara mengatasi masalah pembelian atau uji coba?',
      has: 'Kode, pembayaran, tanda terima, dan pengembalian uang',
      intro: 'Cari yang sesuai dengan masalah Anda. Beberapa jawaban tergantung pada tombol toko yang Anda pakai: “{try}” berarti lewat Kiezel Pay, dan “{gpay}” berarti lewat Garmin.',
      list: {
        over: ['Jam tangan saya menampilkan kode dari kzl.io', 'Masa gratis {h} jam Anda sudah habis. Untuk terus memakai aplikasinya, buka [kzl.io/code](https://kzl.io/code), masukkan kode dari jam tangan, lalu bayar di sana. Pastikan jam tangan tetap terhubung ke ponsel, dan kuncinya terbuka sendiri dalam 5 menit. Tidak jadi? Hapus saja aplikasinya. Tidak pernah ada penagihan otomatis.'],
        expired: ['Kodenya tidak berfungsi', 'Setiap kode berlaku satu jam. Mulai ulang jam tangan untuk mendapat kode baru, dan pastikan Anda memasukkan kode yang sedang tampil di layar.'],
        other: ['Saya ingin membayar dengan cara yang satunya', 'Pasang lagi aplikasinya dengan tombol toko yang satunya, lalu hapus yang pertama. Lihat [perbandingan keduanya](#trial-or-not).'],
        paid: ['Saya sudah membayar, tetapi masih diminta kode', 'Buka [kzl.io/unlock](https://kzl.io/unlock), lalu masukkan kode dari jam tangan dan email yang Anda pakai saat membayar. Emailnya harus sama. Yang Anda beli paket aplikasi (bundle)? Lihat [cara membuka kunci aplikasi di dalamnya](#bundle).'],
        none: ['Saya membayar di toko, tetapi tidak mendapat kode', 'Anda tidak memerlukan kode. Dengan “{gpay}”, aplikasinya tidak terkunci sejak awal. Jika yang menampilkan kode adalah Route Silhouette atau Football Matches, itu bukan soal pembayaran: kodenya untuk [menghubungkan Strava](#route-silhouette-strava) atau [memilih tim Anda](#football-matches-teams).'],
        receipt: ['Saya mencari pembelian lama atau tanda terimanya', 'Dengan Kiezel Pay, ada di [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Dengan Garmin, buka aplikasi Connect IQ, ketuk foto profil Anda, lalu buka riwayat pembelian.'],
        back: ['Saya ingin uang saya kembali', 'Dengan Kiezel Pay, hubungi [layanan bantuannya](https://kiezelpay.com/contact) dalam 30 hari. Dengan Garmin, batasnya 48 jam: di riwayat pembelian pada aplikasi Connect IQ, pilih aplikasinya, laporkan masalah, lalu minta pengembalian uang.'],
        free: ['Aplikasi mana yang gratis?', '{free}. Tidak ada yang perlu dibuka kuncinya.']
      }
    },
    bundle: {
      title: 'Saya sudah membeli paket aplikasi (bundle), tetapi jam tangan masih meminta saya membeli. Apa yang harus saya lakukan?',
      has: 'Cara membuka kunci setiap aplikasi dengan pembelian Kiezel Pay Anda',
      intro: 'Anda tidak perlu membayar apa pun lagi. Setiap aplikasi dalam paket punya uji coba gratis {h} jam sendiri, dan setelah itu jam tangan menampilkan kode. Saat itulah Anda membuka kunci aplikasinya, cukup sekali, dengan pembelian yang sudah Anda lakukan.',
      cards: {
        code: {
          title: 'Buka alamat yang tampil di jam tangan',
          text: 'Alamatnya [kzl.io/code](https://kzl.io/code). Buka di ponsel atau komputer.',
          alt: 'Uji coba gratis sebuah aplikasi habis, dan jam tangan menampilkan alamat kzl.io/code beserta kode.'
        },
        choose: {
          title: 'Pilih “Already Purchased”',
          text: 'Jangan masukkan kode di halaman pertama ini, karena halaman ini mengarah ke pembelian baru. Ketuk <b>Already Purchased</b> (sudah dibeli).',
          alt: 'Di ponsel, halaman meminta kode, dan sebuah jari mengetuk Already Purchased.'
        },
        unlock: {
          title: 'Masukkan email dan kode',
          text: 'Gunakan email yang Anda pakai saat membeli paket dan kode yang sedang tampil di jam tangan. Lalu ketuk <b>Unlock</b> (buka kunci).',
          alt: 'Di ponsel, email dan kode sudah terisi, dan sebuah jari mengetuk Unlock.'
        },
        open: {
          title: 'Tunggu sampai kuncinya terbuka',
          text: 'Paling lama 5 menit. Pastikan jam tangan tetap terhubung ke ponsel, dan ponsel ke internet.',
          note: 'Kodenya masih ada? Jika itu bidang data, keluar dari aktivitas lalu buka lagi.',
          alt: 'Kode hilang dari layar jam tangan, dan aplikasinya kembali.'
        }
      },
      list: {
        each: ['Apakah ini harus dilakukan untuk semua aplikasi?', 'Ya, satu kali untuk setiap aplikasi, saat aplikasi itu memintanya. Emailnya selalu sama, dan kodenya adalah kode yang ditampilkan aplikasi itu. Jika paket Anda mencakup aplikasi yang saya rilis nanti, caranya sama.'],
        none: ['Salah satu aplikasi tidak menampilkan kode', 'Kalau begitu, tidak ada yang perlu dilakukan. Aplikasi itu masih dalam uji coba gratis, atau kuncinya sudah terbuka.'],
        expired: ['Halaman tidak menerima kodenya', 'Setiap kode berlaku satu jam. Mulai ulang jam tangan untuk mendapat kode baru.'],
        email: ['Halaman menyebut saya belum membeli', 'Pastikan emailnya adalah email yang menerima tanda terima paket, dan aplikasi ini termasuk dalam paket itu. Jika semuanya sudah benar, hubungi [layanan bantuan Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['Toko meminta saya membayar sebelum memasang', 'Itu versi “{gpay}”, yang dibayar ke Garmin. Paket Anda berasal dari Kiezel Pay: pasang aplikasinya lewat tombol “{try}”.']
      }
    },
    internet: {
      title: 'Mengapa aplikasi meminta izin untuk memakai internet?',
      has: 'Untuk apa, dan aplikasi mana yang tidak memerlukannya',
      intro: 'Karena aplikasi memerlukan sesuatu yang tidak ada di jam tangan Anda. Koneksinya lewat ponsel, dan alasannya hanya tiga.',
      list: {
        license: ['Untuk mengurus lisensi Anda', 'Semua aplikasi yang dipasang dengan “{try}” memerlukannya, untuk menghitung masa uji coba dan untuk membuka kunci saat Anda membayar.'],
        data: ['Untuk mengambil informasi dari luar', 'Misalnya rute Anda dari Strava, skor pertandingan, atau waktu pasang surut berikutnya di tampilan jam. Tracker memakai internet untuk menunjukkan aktivitas Anda kepada orang yang mengikuti Anda.'],
        usage: ['Untuk mengirim sedikit catatan penggunaan', 'Misalnya di jam tangan apa aplikasinya terpasang. Lihat [apa saja yang dikumpulkan](#usage-data).'],
        offline: ['Ada yang sama sekali tidak memintanya', 'Dengan “{gpay}”, aplikasinya adalah {offline}.']
      }
    },
    'usage-data': {
      title: 'Apakah aplikasi mengumpulkan data tentang penggunaan saya?',
      has: 'Apa yang dikumpulkan, dan apa yang tidak pernah dikumpulkan',
      intro: 'Ya, sedikit: misalnya model jam tangan, bahasanya, serta tahun lahir dan jenis kelamin di profil Garmin Anda. Nama, email, dan akun Garmin Anda tidak pernah dikumpulkan. Datanya tidak pernah dijual atau dipakai untuk iklan. Kebijakan privasi menjelaskan semuanya, termasuk cara meminta agar data Anda dihapus.',
      read: 'Baca kebijakan privasi'
    }
  },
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
        text: 'Kedua tombol membuka toko Connect IQ dan memberi Anda Pacer yang sama. Versi uji coba gratis tersedia untuk lebih sedikit jam tangan, jadi jika jam tangan Anda tidak ada di sana, gunakan tombol yang satunya. Setelah itu, tunggu sampai jam tangan selesai sinkronisasi.',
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
      hr: ['Busur berwarna', 'Detak jantung Anda dan zonanya, di sebagian besar jam tangan bulat dengan layar berwarna. Bisa dimatikan di pengaturan.']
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
  },
  'live-time-predictor': {
    title: 'Bagaimana cara menggunakan Live Time Predictor?',
    intro: 'Menampilkan waktu akhir Anda untuk maksimal 5 jarak sekaligus, saat Anda masih di tengah jalan. Akankah rekor Anda pecah hari ini? Tandanya sudah terlihat sejak awal.',
    sports: 'Bukan hanya untuk lari. Live Time Predictor bisa dipakai di semua aktivitas yang mengukur jarak, seperti bersepeda, jalan kaki, atau mendaki.',
    race: {
      label: 'Contoh: lari 10 km, dengan rekor pribadi 52:00',
      alt: 'Jam tangan dengan Live Time Predictor di km 6, dalam 31:30. 5 km berwarna hijau, selesai dalam 26:30. Perkiraannya 52:30 untuk 10 km, 1:18:45 untuk 15 km, 1:50:45 untuk 21,1 km, dan 3:41:31 untuk 42,2 km.',
      says: [
        'Anda mulai dengan santai. Kalau begini terus, 10 km selesai dalam sekitar 55 menit.',
        'Anda mempercepat ke 5:00 per km, dan semua perkiraan mulai turun.',
        '5 km dalam 26:30. Warnanya berubah hijau, dan waktu Anda tetap di sana.',
        'Waktu untuk 10 km terus turun. Sekarang sudah di bawah 53 menit.',
        '10 km dalam 52:00: sama dengan rekor Anda.',
        'Pertahankan, dan ini jadi rekor baru.',
        '10 km dalam 51:30, rekor baru Anda. Jarak yang lebih jauh menunjukkan hasil yang bisa dicapai dengan pace ini.'
      ]
    },
    steps: {
      title: 'Siap dalam 4 langkah',
      install: {
        title: 'Pasang',
        text: 'Tombolnya membuka toko Connect IQ. Live Time Predictor gratis. Setelah itu, tunggu sampai jam tangan selesai sinkronisasi.',
        alt: 'Aplikasi berpindah dari ponsel ke jam tangan.'
      },
      distances: {
        title: 'Pilih jarak Anda',
        text: 'Bawaannya 5, 10, 15, 21,1, dan 42,2 km. Jika sudah sesuai, lewati langkah ini. Untuk mengubahnya, buka Live Time Predictor di aplikasi Connect IQ di ponsel, lalu ketuk <b>Pengaturan</b>. Pilih berapa jarak yang tampil di layar, maksimal 5, lalu isi masing-masing dalam meter.',
        note: 'Anda juga bisa mengatur hingga 3 pengingat. Setiap sekian menit atau meter, jam tangan bergetar dan menampilkan pesan yang Anda tulis, misalnya pengingat untuk minum.',
        alt: 'Pengaturan di ponsel: 5 jarak di layar, yaitu 5000, 10000, 15000, 21097, dan 42195 meter.'
      },
      add: {
        title: 'Beri Live Time Predictor layar sendiri',
        text: 'Di jam tangan, pilih aktivitas yang Anda inginkan, misalnya Lari, lalu tambahkan layar data khusus untuk Live Time Predictor dengan satu bidang saja:',
        note: 'Lakukan hal yang sama di setiap aktivitas yang akan memakai Live Time Predictor. Nama menu sedikit berbeda di tiap jam tangan. Di Instinct 2, pilih tata letak dengan dua bidang.',
        alt: 'Menu jam tangan satu per satu, sampai ke Live Time Predictor.'
      },
      go: {
        title: 'Mulai',
        text: 'Mulai aktivitas Anda dan gulir ke layar Live Time Predictor. Perkiraannya menemani Anda sepanjang jalan.',
        alt: 'Jam tangan bergulir dari layar data lain ke layar Live Time Predictor.'
      }
    },
    parts: {
      title: 'Arti setiap angka',
      alt: 'Layar Live Time Predictor di km 6 pada contoh.',
      dist: ['Jarak', 'Jarak yang sudah Anda tempuh.'],
      own: ['Pace rata-rata Anda', 'Hijau saat Anda sedang lebih cepat dari rata-rata itu, merah saat lebih lambat.'],
      reached: ['Jarak yang sudah tercapai', 'Warnanya berubah hijau, dan waktu Anda di jarak itu tetap ada di layar.'],
      next: ['Jarak berikutnya', 'Waktu Anda di setiap jarak, jika pace rata-rata dipertahankan.'],
      time: ['Waktu', 'Waktu Anda sejauh ini.']
    }
  },
  tracker: {
    title: 'Bagaimana cara menggunakan Tracker Data Field?',
    intro: 'Keluarga dan teman bisa mengikuti aktivitas Anda dari mana saja, lewat ponsel atau komputer. Mereka tidak perlu aplikasi atau akun, cukup sebuah halaman dan Track ID Anda.',
    sports: 'Bukan hanya untuk lari. Tracker bisa dipakai di semua aktivitas yang mengukur jarak, seperti bersepeda, jalan kaki, atau mendaki.',
    race: {
      label: 'Contoh: yang dilihat pengikut Anda saat Anda berlari 10 km',
      alt: 'Ponsel dengan halaman yang dibuka pengikut Anda, di km 4,81 pada contoh: 25:00, pace rata-rata 5:11 per km, status “Merekam”, dan pembaruan berikutnya dalam 5:00.',
      says: [
        'Anda mulai. Setiap 5 menit, jam tangan mengirim angka-angka Anda.',
        'Pembaruan pertama: 0,95 km dalam 5:00.',
        'Anda terus berlari, dan halaman menghitung mundur ke pembaruan berikutnya.',
        'Setelah 25 menit, pengikut Anda melihat 4,81 km dengan 5:11 per km.',
        'Mereka tidak perlu melakukan apa pun. Angkanya berubah sendiri.',
        'Selesai: 10 km dalam 50:30. Pengikut Anda juga langsung tahu.'
      ]
    },
    steps: {
      title: 'Siap dalam 5 langkah',
      install: {
        title: 'Pasang',
        text: 'Kedua tombol membuka toko Connect IQ dan memberi Anda Tracker yang sama. Beberapa jam tangan hanya ada di salah satu tombol, jadi jika jam tangan Anda tidak ada di sana, gunakan tombol yang satunya. Setelah itu, tunggu sampai jam tangan selesai sinkronisasi.',
        alt: 'Aplikasi berpindah dari ponsel ke jam tangan.'
      },
      add: {
        title: 'Beri Tracker layar sendiri',
        text: 'Di jam tangan, pilih aktivitas yang Anda inginkan, misalnya Lari, lalu tambahkan layar data khusus untuk Tracker dengan satu bidang saja:',
        note: 'Lakukan hal yang sama di setiap aktivitas yang akan memakai Tracker. Nama menu sedikit berbeda di tiap jam tangan. Di Instinct 2, pilih tata letak dengan dua bidang.',
        alt: 'Menu jam tangan satu per satu, sampai ke Tracker Data Field.'
      },
      share: {
        title: 'Bagikan Track ID Anda',
        text: 'Buka aktivitas dan gulir ke layar Tracker. Kode di sana adalah Track ID Anda. Kirimkan kepada pengikut Anda, bersama alamat <b>apps.mmendelson.com/tracker</b>. Kodenya sama di setiap aktivitas, jadi cukup sekali saja.',
        note: 'Ingin yang baru? Di aplikasi Connect IQ di ponsel, buka Tracker, ketuk Pengaturan, lalu aktifkan opsi untuk membuat Track ID baru. Aktivitas berikutnya memakai yang baru, lalu opsinya mati sendiri, jadi Track ID baru itu tetap dipakai.',
        alt: 'Jam tangan menampilkan Track Id: 7K2QX. Kodenya dikirim ke seorang teman lewat pesan, bersama alamat halamannya.'
      },
      follow: {
        title: 'Pengikut Anda memasukkannya',
        text: 'Mereka membuka halaman, memasukkan Track ID Anda, lalu mengetuk <b>{track}</b>. Itu saja. Setelah itu, halamannya diperbarui sendiri setiap 5 menit.',
        note: 'Saat aktivitas baru dimulai, angka pertama bisa perlu waktu hingga 10 menit untuk muncul.',
        alt: 'Di halaman, seorang teman memasukkan 7K2QX dan mengetuk “Lacak”. Angka-angka aktivitas muncul, dan berubah setiap 5 menit.'
      },
      go: {
        title: 'Mulai',
        text: 'Mulai aktivitas Anda dan bawa ponsel, terhubung ke jam tangan dan ke internet. Ponsellah yang mengirim angka-angka Anda.',
        note: 'Di akhir, beri jeda sekitar 5 menit antara berhenti dan menyimpan, supaya pengikut Anda mendapat angka terakhir. Mereka bisa melihatnya hingga 24 jam.',
        alt: 'Jam tangan bergulir dari layar data lain ke layar dengan Track ID.'
      }
    },
    parts: {
      title: 'Yang dilihat pengikut Anda',
      alt: 'Angka-angka di halaman pada km 4,81 dalam contoh.',
      next: ['Pembaruan berikutnya', 'Berapa lama lagi sampai halaman menampilkan angka baru dengan sendirinya.'],
      clock: ['Waktu di jam tangan Anda', 'Kapan jam tangan mengirim angka-angka ini. Jika zona waktunya berbeda, ini waktu di tempat Anda, bukan di tempat mereka.'],
      elapsed: ['Waktu berlalu', 'Sudah berapa lama Anda beraktivitas, tanpa jeda.'],
      pace: ['Pace dan kecepatan', 'Rata-rata Anda sejak mulai.'],
      dist: ['Jarak', 'Jarak yang sudah Anda tempuh.'],
      heart: ['Detak jantung', 'Rata-rata Anda sejak mulai.'],
      laps: ['Lap', 'Lap yang sedang Anda jalani. Jika jam tangan mencatat satu lap setiap km, itu juga kilometer yang sedang Anda tempuh.'],
      status: ['Status', 'Apakah Anda sedang bergerak, berhenti sejenak, atau sudah selesai.'],
      note: 'Di bawahnya, halaman juga menampilkan jam tangan yang Anda pakai dan olahraga yang sedang Anda lakukan.'
    }
  },
  'live-predictor-premium': {
    title: 'Bagaimana cara menggunakan Live Predictor Premium?',
    intro: 'Pilih hingga 5 target, masing-masing berupa jarak atau waktu. Layar menampilkan waktu Anda di setiap jarak, dan seberapa jauh Anda akan sampai dalam setiap waktu, berdasarkan hasil Anda sejauh ini.',
    sports: 'Bukan hanya untuk lari. Live Predictor Premium bisa dipakai di semua aktivitas yang mengukur jarak, seperti bersepeda, jalan kaki, atau mendaki, dengan pace atau kecepatan di layar.',
    race: {
      label: 'Contoh: 5 km, 30 menit, dan 10 km dalam satu lari',
      alt: 'Jam tangan dengan Live Predictor Premium di km 5,4, dalam 28:06. 5 km berwarna hijau, selesai dalam 26:10. Perkiraannya 5,77 km dalam 30 menit, dan 52:02 untuk 10 km.',
      says: [
        'Anda mulai dengan santai. Kalau begini terus, 10 km selesai dalam sekitar 53 menit.',
        'Anda mempercepat ke 4:50 per km, dan ketiganya membaik.',
        'Target pertama: 5 km dalam 26:10. Warnanya berubah hijau dan tetap di sana.',
        'Target berikutnya berupa waktu. Seberapa jauh Anda sampai dalam 30 menit?',
        '5,79 km. Yang ini juga tercapai.',
        'Tinggal 10 km, dan waktunya terus turun.',
        '10 km dalam 50:20. Ketiga hasilnya tetap ada di layar.'
      ]
    },
    steps: {
      title: 'Siap dalam 4 langkah',
      install: {
        title: 'Pasang',
        text: 'Kedua tombol membuka toko Connect IQ dan memberi Anda Live Predictor Premium yang sama. Beberapa jam tangan hanya ada di salah satu tombol, jadi jika jam tangan Anda tidak ada di sana, gunakan tombol yang satunya. Setelah itu, tunggu sampai jam tangan selesai sinkronisasi.',
        alt: 'Aplikasi berpindah dari ponsel ke jam tangan.'
      },
      targets: {
        title: 'Pilih target Anda',
        text: 'Di ponsel, buka Live Predictor Premium di aplikasi Connect IQ, lalu ketuk <b>Pengaturan</b>. Pilih jumlah target yang Anda inginkan, lalu isi setiap jarak dalam meter. Lebih suka waktu? Aktifkan sakelar di atas jarak itu, lalu isi jam, menit, dan detiknya.',
        note: 'Beberapa jam tangan maksimal 3 target. Di sebagian besar jam tangan, Anda juga bisa mengatur hingga 3 pengingat. Setiap sekian menit atau meter, jam tangan bergetar dan menampilkan pesan yang Anda tulis, misalnya pengingat untuk minum. Di sana Anda juga bisa mengganti pace dengan kecepatan.',
        alt: 'Pengaturan di ponsel: 3 target, yaitu 5000 meter, 30 menit, dan 10000 meter.'
      },
      add: {
        title: 'Beri Live Predictor Premium layar sendiri',
        text: 'Di jam tangan, pilih aktivitas yang Anda inginkan, misalnya Lari, lalu tambahkan layar data khusus untuk Live Predictor Premium dengan satu bidang saja:',
        note: 'Lakukan hal yang sama di setiap aktivitas yang akan memakai Live Predictor Premium. Nama menu sedikit berbeda di tiap jam tangan. Di Instinct 2, pilih tata letak dengan dua bidang.',
        alt: 'Menu jam tangan satu per satu, sampai ke Live Predictor Premium.'
      },
      go: {
        title: 'Mulai',
        text: 'Mulai aktivitas Anda dan gulir ke layar Live Predictor Premium. Perkiraannya menemani Anda sepanjang jalan.',
        alt: 'Jam tangan bergulir dari layar data lain ke layar Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Arti setiap angka',
      alt: 'Layar Live Predictor Premium di km 5,4 pada contoh.',
      dist: ['Jarak', 'Jarak yang sudah Anda tempuh.'],
      own: ['Pace Anda', 'Rata-rata Anda ({avg}). Hijau saat Anda sedang lebih cepat dari rata-rata itu, merah saat lebih lambat. Di pengaturan, Anda bisa menampilkan pace saat ini ({now}) sebagai gantinya, atau keduanya bergantian.'],
      reached: ['Target yang sudah tercapai', 'Warnanya berubah hijau, dan hasil Anda tetap ada di layar.'],
      byTime: ['Target waktu berikutnya', 'Seberapa jauh Anda sampai dalam waktu itu, jika pace rata-rata dipertahankan.'],
      byDistance: ['Target jarak berikutnya', 'Waktu Anda di jarak itu, jika pace rata-rata dipertahankan.'],
      time: ['Waktu', 'Waktu Anda sejauh ini.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Bagaimana cara menggunakan Live Pace Speed Calculator?',
    intro: 'Atur hingga 5 target, masing-masing berisi jarak dan waktu. Layar menampilkan pace yang dibutuhkan setiap target dari posisi Anda sekarang, dan warnanya menunjukkan apakah Anda sudah cukup cepat.',
    sports: 'Bukan hanya untuk lari. Live Pace Speed Calculator bisa dipakai di semua aktivitas yang mengukur jarak, seperti bersepeda, jalan kaki, atau mendaki, dengan pace atau kecepatan di layar.',
    race: {
      label: 'Contoh: 5 km dalam 26:00, dan 10 km dalam 52:00 atau bahkan 50:00',
      alt: 'Jam tangan dengan Live Pace Speed Calculator di km 7, dalam 35:52. 5 km berwarna hijau, selesai dalam 25:40. Untuk 10 km dalam 52:00 dibutuhkan 5:22 per km, berwarna putih. Untuk 10 km dalam 50:00 dibutuhkan 4:42 per km, berwarna merah.',
      says: [
        'Anda mulai dengan 5:20 per km. Ketiga target butuh lebih cepat, jadi semuanya merah.',
        'Anda mempercepat ke 4:50. Sekarang sudah cukup untuk semuanya, dan warnanya berubah putih.',
        '5 km dalam 25:40. Target pertama berubah hijau, dengan waktu Anda.',
        'Dengan 5:06 per km, 52:00 masih bisa dicapai. Untuk 50:00, belum cukup.',
        'Waktu 50 menit habis di km 9,77. Target itu tetap merah.',
        'Yang satunya masih bisa dikejar.',
        '10 km dalam 51:10. Dua dari tiga target tercapai.'
      ]
    },
    steps: {
      title: 'Siap dalam 4 langkah',
      install: {
        title: 'Pasang',
        text: 'Kedua tombol membuka toko Connect IQ dan memberi Anda Live Pace Speed Calculator yang sama. Beberapa jam tangan hanya ada di salah satu tombol, jadi jika jam tangan Anda tidak ada di sana, gunakan tombol yang satunya. Setelah itu, tunggu sampai jam tangan selesai sinkronisasi.',
        alt: 'Aplikasi berpindah dari ponsel ke jam tangan.'
      },
      goals: {
        title: 'Atur target Anda',
        text: 'Di ponsel, buka Live Pace Speed Calculator di aplikasi Connect IQ, lalu ketuk <b>Pengaturan</b>. Pilih jumlah target yang Anda inginkan, maksimal 5, lalu isi jarak masing-masing dalam meter, dan waktunya dalam jam, menit, dan detik.',
        note: 'Dua target boleh berjarak sama: satu waktu yang Anda yakin bisa, dan satu yang Anda impikan. Di sana Anda juga bisa mengganti pace dengan kecepatan.',
        alt: 'Pengaturan di ponsel: 3 target, yaitu 5000 meter dalam 26 menit, 10000 meter dalam 52 menit, dan 10000 meter dalam 50 menit.'
      },
      add: {
        title: 'Beri Live Pace Speed Calculator layar sendiri',
        text: 'Di jam tangan, pilih aktivitas yang Anda inginkan, misalnya Lari, lalu tambahkan layar data khusus untuk Live Pace Speed Calculator dengan satu bidang saja:',
        note: 'Lakukan hal yang sama di setiap aktivitas yang akan memakai Live Pace Speed Calculator. Nama menu sedikit berbeda di tiap jam tangan. Di Instinct 2, pilih tata letak dengan dua bidang.',
        alt: 'Menu jam tangan satu per satu, sampai ke Live Pace Speed Calculator.'
      },
      go: {
        title: 'Mulai',
        text: 'Mulai aktivitas Anda, gulir ke layar Live Pace Speed Calculator, dan ikuti pace dari target yang Anda kejar.',
        alt: 'Jam tangan bergulir dari layar data lain ke layar Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Arti setiap angka',
      alt: 'Layar Live Pace Speed Calculator di km 7 pada contoh.',
      dist: ['Jarak', 'Jarak yang sudah Anda tempuh.'],
      own: ['Pace Anda', 'Bergantian antara rata-rata Anda ({avg}) dan pace saat ini ({now}). Merah saat Anda lebih lambat dari rata-rata.'],
      reached: ['Target yang sudah tercapai', 'Warnanya berubah hijau dan menampilkan waktu Anda.'],
      enough: ['Target berwarna putih', 'Pace yang dibutuhkan mulai dari sini. Putih berarti Anda sekarang sudah cukup cepat. Baris di atasnya bergantian menampilkan jarak dan waktu target itu.'],
      faster: ['Target berwarna merah', 'Anda perlu lebih cepat dari sekarang. Jika waktunya habis sebelum Anda sampai, warnanya tetap merah dan layar menunjukkan seberapa jauh Anda sampai.'],
      time: ['Waktu', 'Waktu Anda sejauh ini.']
    }
  },
  'football-matches': {
    title: 'Bagaimana cara menggunakan tampilan jam Football Matches?',
    intro: 'Pilih tim Anda sekali saja, dan jam tangan menampilkan pertandingan berikutnya, skor langsung, dan pencetak golnya.',
    also: 'Ikuti klub dan tim nasional, hingga 200 tim.',
    race: {
      label: 'Contoh: hari pertandingan',
      alt: 'Jam tangan dengan tampilan jam Football Matches pukul 17:40: Harbor 2–1 Oakvale, sedang berlangsung, menit ke-86, gol terakhir oleh Costa.',
      slider: 'Waktu',
      says: [
        'Sebelum pertandingan, Anda melihat siapa yang bermain berikutnya, dan kapan.',
        'Setengah jam sebelumnya, hitung mundur dimulai.',
        'Kick-off. Anda melihat menit, skor, dan pencetak golnya.',
        'Turun minum.',
        'Babak kedua. Skor diperbarui kira-kira setiap 5 menit.',
        'Pertandingan selesai, dan skor akhir tetap tampil sekitar setengah jam.',
        'Lalu muncul pertandingan Anda berikutnya, dengan hasil terakhir di atasnya.'
      ]
    },
    steps: {
      title: 'Siap dalam 4 langkah',
      install: {
        title: 'Pasang',
        text: 'Kedua tombol membuka toko Connect IQ dan memberi Anda tampilan jam yang sama. Versi uji coba gratis tersedia untuk lebih sedikit jam tangan, jadi jika jam tangan Anda tidak ada di sana, gunakan tombol yang satunya. Setelah itu, tunggu sampai jam tangan selesai sinkronisasi.',
        then: 'Jika belum ada di layar jam tangan, pilih di sana:',
        alt: 'Tampilan jam terpasang di ponsel. Lalu jam tangan melakukan sinkronisasi, dan tampilan jamnya ada di sana.'
      },
      code: {
        title: 'Dapatkan kode Anda',
        text: 'Saat pertama kali, jam tangan menampilkan kode berisi 5 karakter. Dekatkan ponsel Anda, terhubung ke jam tangan dan ke internet. Mungkin perlu beberapa menit.',
        alt: 'Jam tangan menunggu kodenya, lalu menampilkannya: ZA8MG.'
      },
      teams: {
        title: 'Pilih tim Anda',
        text: 'Di ponsel atau komputer, buka {page}, masukkan kodenya, lalu centang tim yang Anda ikuti. Jika dua tim bermain bersamaan, jam tangan menampilkan yang lebih atas di daftar Anda, jadi urutkan sesuka Anda.',
        note: 'Ingin mengganti tim nanti? Buka halaman yang sama dan masukkan kode yang sama. Jika kodenya hilang, lihat di pengaturan aplikasi.',
        alt: 'Di halaman, kodenya dimasukkan, dua tim dicentang dan diurutkan, lalu selesai.'
      },
      go: {
        title: 'Selesai',
        text: 'Dalam beberapa menit, jam tangan menampilkan pertandingan berikutnya. Di hari pertandingan, tampilannya berubah sendiri, jadi tidak ada yang perlu dibuka atau dimulai.',
        note: 'Kabarnya masuk lewat ponsel, jadi pastikan ponsel tetap dekat dan online.',
        alt: 'Kode di jam tangan berganti menjadi pertandingan berikutnya: Harbor melawan Oakvale, hari ini pukul 16:00.'
      }
    },
    parts: {
      title: 'Apa saja yang ada di layar',
      alt: 'Jam tangan dengan tampilan jam Football Matches saat pertandingan, dengan semua yang ditampilkannya.',
      date: ['Tanggal dan waktu', 'Anda bisa menambahkan detik di pengaturan.'],
      data: ['Dua angka Anda', 'Detak jantung dan baterai, sampai Anda memilih yang lain di pengaturan.'],
      tag: ['Yang sedang terjadi', '{live} selama pertandingan berlangsung. Setengah jam sebelumnya, yang muncul {soon}.'],
      minute: ['Menit', 'Sudah sampai menit berapa, atau berapa lama lagi sampai kick-off. Kosong jika tidak ada menit resmi, misalnya saat turun minum.'],
      state: ['Kompetisi', 'Juga babak pertandingannya. Sebelumnya, ada waktu kick-off, dan sesudahnya, {end}.'],
      score: ['Skor', 'Tim tuan rumah ada di kiri.'],
      goal: ['Gol terakhir', 'Siapa yang mencetak, dan kapan, jika kabarnya tersedia.']
    }
  },
  'route-silhouette': {
    title: 'Bagaimana cara menggunakan Route Silhouette?',
    intro: 'Pergilah lari, bersepeda, atau mendaki, dan gambar rute Anda muncul di tampilan jam, dengan jarak, pace, dan waktunya. Datanya datang sendiri dari Strava.',
    also: 'Ada dua versi, gratis dan Premium. Cara mengaturnya sama, jadi jawaban ini berlaku untuk keduanya.',
    race: {
      label: 'Contoh: dari aktivitas Anda ke tampilan jam',
      alt: 'Jam tangan dengan Route Silhouette: gambar rute berwarna merah, 8.20 km, pace 5:30, dan waktu 45.06.',
      slider: 'Contoh',
      says: [
        'Berangkat seperti biasa dan rekam aktivitas Anda.',
        'Simpan, dan aktivitasnya masuk ke Strava.',
        'Jam tangan mencarinya sendiri. Biasanya beberapa menit, paling lama satu jam.',
        'Ini dia: rute Anda, dengan jarak, pace, dan waktunya.'
      ]
    },
    versions: {
      title: 'Gratis atau Premium?',
      free: ['Versi gratis', [
        'Rute Anda, dengan jarak, pace atau kecepatan, dan waktunya.',
        'Satu tata letak, dan Anda memilih warnanya.'
      ]],
      premium: ['Premium', [
        'Tiga tata letak, dengan atau tanpa gambar latar.',
        'Lebih banyak yang bisa ditampilkan: detak jantung, baterai, langkah, waktu pasang surut berikutnya, dan angka lain dari hari Anda.',
        'Anda memilih aktivitas mana yang tetap di layar, dan apa saja yang tampil darinya.'
      ]],
      note: 'Keduanya aplikasi terpisah. Jika berpindah dari satu ke yang lain, ambil kode dan hubungkan Strava lagi di aplikasi yang baru.'
    },
    steps: {
      title: 'Siap dalam 4 langkah',
      install: {
        title: 'Pasang',
        text: 'Tombol pertama adalah versi gratis. Dua lainnya memberi Anda Premium yang sama. Jika jam tangan Anda tidak ada di tombol dengan uji coba gratis, gunakan tombol terakhir. Setelah itu, tunggu sampai jam tangan selesai sinkronisasi.',
        then: 'Jika belum ada di layar jam tangan, pilih di sana:',
        free: 'Versi gratis.',
        trial: 'Premium. Gratis {h} jam. Setelah itu, Anda yang memutuskan.',
        buy: 'Premium. Melalui pembayaran resmi Garmin.',
        alt: 'Tampilan jam terpasang di ponsel. Lalu jam tangan melakukan sinkronisasi, dan tampilan jamnya ada di sana.'
      },
      code: {
        title: 'Dapatkan kode Anda',
        text: 'Saat pertama kali, jam tangan meminta kode dan menampilkannya dalam 5 menit. Kodenya 4 karakter. Pastikan ponsel tetap dekat dan online.',
        note: 'Kode berlaku satu jam. Setelah itu, jam tangan menampilkan kode baru, jadi selalu pakai kode yang ada di layar.',
        alt: 'Jam tangan menunggu kodenya, lalu menampilkannya: K7P2.'
      },
      strava: {
        title: 'Hubungkan Strava',
        text: 'Di ponsel atau komputer, buka {page}, masukkan kodenya, lalu ketuk <b>Next</b>. Masuk ke Strava, biarkan semua kotak tercentang, lalu beri izin. Selesai saat Anda melihat <b>Paired Successfully</b>.',
        note: 'Aktivitas Anda harus masuk ke Strava dengan sendirinya. Jika belum, hubungkan Strava dulu di aplikasi Garmin Connect.',
        alt: 'Di halaman, kodenya dimasukkan. Lalu Strava meminta izin, dan jam tangan pun terhubung.'
      },
      go: {
        title: 'Tunggu rute Anda',
        text: 'Aktivitas terakhir dengan GPS muncul dalam sekitar 10 menit. Setelah itu, setiap aktivitas baru masuk sendiri, biasanya dalam beberapa menit dan paling lama sekitar satu jam.',
        alt: 'Tampilan jam yang masih tanpa data, lalu dengan rute, 8.20 km, pace 5:30, dan waktu 45.06.'
      }
    },
    parts: {
      title: 'Apa saja yang ada di layar',
      alt: 'Jam tangan dengan versi gratis Route Silhouette, dengan semua yang ditampilkannya.',
      route: ['Rute Anda', 'Gambar aktivitas terakhir Anda yang memiliki peta.'],
      dist: ['Jarak', 'Dalam kilometer atau mil.'],
      pace: ['Pace', 'Rata-rata Anda. Bisa juga diganti dengan kecepatan.'],
      time: ['Waktu', 'Berapa lama Anda bergerak, dalam menit dan detik. Jika lebih dari satu jam, tampilannya seperti 1:00.40.'],
      clock: ['Waktu dan tanggal', 'Detik muncul saat Anda mengangkat pergelangan tangan.'],
      note: 'Ini versi gratis. Premium menampilkan hal yang sama dan lebih banyak lagi, dalam tata letak pilihan Anda.'
    },
    trouble: {
      title: 'Jika rute tidak muncul, atau terlalu lama',
      intro: 'Periksa satu per satu, mulai dari yang paling sederhana.',
      list: {
        map: ['Apakah aktivitasnya ada di Strava, lengkap dengan peta?', 'Jam tangan mengambilnya dari sana. Aktivitas tanpa peta, misalnya di treadmill, tidak punya rute, jadi jam tangan tetap menampilkan aktivitas terakhir yang punya rute.'],
        phone: ['Apakah ponsel Anda dekat?', 'Jam tangan mencari rute lewat ponsel, dan hanya selama Route Silhouette menjadi tampilan jam yang Anda pakai. Pastikan jam tangan terhubung dan ponsel online.'],
        hour: ['Sudah satu jam?', 'Biasanya hanya beberapa menit, tetapi bisa juga selama itu.'],
        activity: ['Di Premium, apakah sudah diatur untuk mengikuti aktivitas terbaru?', 'Di pengaturan, <b>{activity}</b> harus diatur ke <b>{latest}</b>. Jika tidak, layar tetap menampilkan aktivitas yang Anda pilih.'],
        code: ['Apakah ada kode 4 karakter di jam tangan?', 'Berarti Strava belum terhubung. Buka {page}, masukkan kode yang sekarang ada di layar, dan biarkan semua kotak tercentang di Strava.'],
        stopped: ['Tadinya berfungsi, lalu berhenti?', 'Buka {page} dan ketuk <b>Reconnect with Strava</b>. Untuk ini tidak perlu kode. Jika jam tangan menampilkan kode baru, masukkan di sana.'],
        kzl: ['Apakah yang diminta kode dari kzl.io?', 'Itu kode lain: masa uji coba gratis Premium Anda sudah habis. Lihat [cara mengatasi masalah pembelian atau uji coba](#purchase-and-trial).'],
        help: ['Masih belum muncul?', 'Tulis kepada saya. Buka halaman aplikasinya di toko Connect IQ, pilih opsi untuk melaporkan masalah, dan sebutkan jam tangan yang Anda pakai.']
      }
    }
  },
  'which-data-field': {
    title: 'Bidang data mana yang sebaiknya saya pakai?',
    has: 'Kegunaan masing-masing, berdampingan',
    intro: 'Mulailah dari apa yang ingin Anda ketahui selama aktivitas. Semuanya bisa dipakai di aktivitas apa pun yang mengukur jarak, bukan hanya lari.',
    free: 'Gratis',
    when: 'Pakai saat',
    how: 'Cara menggunakan',
    groups: {
      finish: 'Kapan saya akan selesai?',
      pace: 'Seberapa cepat saya harus melaju?',
      fans: 'Bisakah orang lain mengikuti saya?'
    },
    apps: {
      'live-time-predictor': ['Waktu akhir Anda untuk maksimal 5 jarak sekaligus, jika pace rata-rata dipertahankan.', 'Anda tidak punya target waktu, dan hanya ingin tahu hasil apa yang bisa dicapai dengan pace hari ini.'],
      'live-predictor-premium': ['Sama, ditambah seberapa jauh Anda sampai dalam waktu tertentu. Bisa juga menampilkan kecepatan dan pace saat ini.', 'target Anda berupa waktu, misalnya tes lari 12 menit atau bersepeda satu jam, atau Anda ingin fitur tambahan itu.'],
      pacer: ['Satu jarak dan satu target waktu. Menampilkan pace yang dibutuhkan mulai dari sini, dan seberapa jauh Anda unggul atau tertinggal.', 'Anda punya satu target: selesai dalam waktu tertentu.'],
      'split-pacer-pro': ['Satu target untuk finis dan hingga 4 target antara di sepanjang rute, masing-masing dengan waktu atau pace sendiri.', 'pace Anda berubah di sepanjang rute, misalnya karena banyak tanjakan, atau Anda punya rencana untuk setiap bagian.'],
      'live-pace-speed-calculator': ['Hingga 5 target berdampingan, dengan pace yang dibutuhkan masing-masing. Sekali lihat, Anda tahu target mana yang bisa dicapai dengan kecepatan sekarang.', 'Anda punya lebih dari satu target, misalnya waktu yang aman dan waktu impian.'],
      tracker: ['Halaman tempat siapa pun yang punya kode Anda bisa melihat jarak, waktu, dan pace Anda, setiap 5 menit.', 'keluarga dan teman ingin mengikuti aktivitas Anda dari jauh.']
    },
    notes: { finish: 'Live Predictor Premium bisa melakukan semua yang dilakukan Live Time Predictor, jadi Anda hanya perlu salah satunya.' }
  },
  settings: {
    title: 'Fungsi setiap pengaturan',
    intro: 'Di ponsel, buka {name} di aplikasi Connect IQ, lalu ketuk <b>Pengaturan</b>. Di bawah ini urutannya sama seperti di aplikasi, lengkap dengan nilai awalnya. Perubahan berlaku saat Anda membuka aktivitas berikutnya di jam tangan.',
    faceIntro: 'Di ponsel, buka {name} di aplikasi Connect IQ, lalu ketuk <b>Pengaturan</b>. Di sebagian besar jam tangan, Anda juga bisa mengubahnya langsung di sana: tahan MENU, pilih <b>{face}</b>, tekan START, lalu pilih ikon penggeser. Di bawah ini urutannya sama seperti di aplikasi, lengkap dengan nilai awalnya.',
    on: 'Aktif',
    off: 'Nonaktif',
    upTo: { 3: 'Sama untuk nomor 2 dan 3.', 4: 'Sama untuk nomor 2, 3, dan 4.', 5: 'Sama untuk nomor 2, 3, 4, dan 5.' },
    drink: 'Minum',
    same: {
      unit: 'Cara jam tangan menampilkan seberapa cepat Anda melaju.',
      invert: 'Hitam di atas putih, bukan putih di atas hitam.',
      heart: 'Busur berwarna di sekeliling layar, dengan detak jantung Anda dan zonanya. Hanya ada di layar bulat berwarna.',
      window: 'Pace saat ini adalah rata-rata dari beberapa detik terakhir, dan di sini Anda menentukan berapa detik. Makin banyak detik, angkanya makin stabil. Makin sedikit, makin cepat berubah.',
      rotate: 'Berguna saat target Anda lebih banyak daripada yang muat di layar. Setelah semua yang terlihat selesai, yang pertama memberi tempat untuk target berikutnya di daftar.',
      count: 'Berapa banyak yang tampil sekaligus. Makin sedikit, angkanya makin besar.',
      alert: 'Jam tangan bergetar dan menampilkan pesan secara berkala, misalnya untuk mengingatkan Anda minum. Maksimal 3.',
      message: 'Isi pengingatnya. Muncul di samping kata {time}, jadi tulis yang singkat.',
      each: 'Apakah angka berikutnya dihitung dalam menit atau meter.',
      every: 'Seberapa sering pengingat muncul lagi. Dalam menit, 15 berarti setiap 15 menit. Dalam meter, 5000 berarti setiap 5 km.',
      lasts: 'Berapa detik pesannya tetap di layar.'
    },
    pacer: {
      distance: 'Seberapa jauh jarak yang akan Anda tempuh, dalam meter. 10 km ditulis 10000.',
      time: 'Target waktu Anda. Untuk 50 menit, isi 0, 50, dan 0.',
      swap: 'Pace rata-rata dan pace saat ini bergantian tampil di layar. Di sini Anda menentukan berapa detik masing-masing.',
      summary: 'Saat Anda menyimpan aktivitas, Garmin Connect ikut menyimpan target, waktu akhir, dan pace rata-rata Anda.',
      laps: 'Berguna saat jarak di jam tangan dan papan jarak di rute tidak cocok. Tekan tombol Lap saat melewati papan, dan jarak Anda naik ke lap penuh berikutnya. Matikan lap otomatis di aktivitas, karena efeknya sama.',
      near: 'Jika ini juga aktif, tombol Lap membawa Anda ke lap penuh terdekat, naik atau turun. Berguna jika jarak di jam tangan mendahului papannya.',
      lap: 'Jarak antara papan yang satu dan berikutnya. 1000 berarti satu papan setiap kilometer.',
      countdown: 'Menampilkan sisa waktu sampai target waktu Anda, bukan sisa jarak.',
      note: 'Beberapa jam tangan punya lebih sedikit pengaturan. Model yang paling lama hanya punya jarak dan waktu.'
    },
    'split-pacer-pro': {
      distance: 'Seberapa jauh jarak yang akan Anda tempuh, dalam meter. 10 km ditulis 10000.',
      usePace: 'Cara Anda menentukan target finis. Jika nonaktif, yang dipakai waktu di bawah. Jika aktif, yang dipakai pace.',
      time: 'Target waktu Anda, jika memakai waktu. Untuk 50 menit, isi 0, 50, dan 0.',
      pace: 'Pace rata-rata Anda per kilometer dari start sampai finis, jika memakai pace.',
      count: 'Berapa target antara yang Anda inginkan sebelum finis. Dengan 0, hanya ada finis. Di beberapa jam tangan, maksimal 2.',
      split: 'Jarak target antara ini dari start, dalam meter. Isi yang terdekat lebih dulu.',
      splitUsePace: 'Cara Anda menentukan target antara ini. Jika nonaktif, berupa waktu. Jika aktif, berupa pace.',
      splitGoal: 'Kapan Anda ingin tiba di sana, selalu dihitung dari start: waktu atau pace rata-rata. Yang berlaku hanya yang Anda pilih di atas.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect menyimpan grafik setiap perkiraan, dari awal sampai akhir. Aktifkan ini untuk hanya menyimpan waktu akhir.',
      distance: 'Jarak yang ingin Anda ketahui waktu akhirnya, dalam meter. 10 km ditulis 10000. Tidak memakai kelima-limanya? Biarkan saja yang lain.',
      rotate: 'Berguna saat jarak Anda lebih banyak daripada yang muat di layar. Setelah semua yang terlihat selesai, yang pertama memberi tempat untuk jarak berikutnya di daftar.'
    },
    tracker: {
      id: 'Kode yang Anda bagikan, sama dengan yang tampil di jam tangan. Jika tertulis <b>undefined</b>, buka dulu aktivitas dengan Tracker satu kali, lalu kembali ke sini.',
      newId: 'Aktivitas berikutnya mendapat Track ID baru. Setelah itu opsi ini mati sendiri, jadi Track ID baru itu tetap dipakai.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect menyimpan grafik setiap perkiraan, dari awal sampai akhir. Aktifkan ini untuk hanya menyimpan hasil akhir.',
      useTime: 'Jenis target ini. Jika nonaktif, berupa jarak, dan Anda melihat kapan akan tiba. Jika aktif, berupa waktu, dan Anda melihat seberapa jauh akan sampai.',
      distance: 'Targetnya, jika berupa jarak. Diisi dalam meter, jadi 10 km ditulis 10000.',
      time: 'Targetnya, jika berupa waktu. Untuk setengah jam, isi 0, 30, dan 0.',
      window: 'Pace saat ini adalah rata-rata dari beberapa detik terakhir, dan di sini Anda menentukan berapa detik. Inilah yang membuat pace Anda berwarna hijau atau merah. Makin banyak detik, angkanya makin stabil. Makin sedikit, makin cepat berubah.',
      after: 'Berapa detik berlalu sebelum grafik di Garmin Connect dimulai. Nilai awalnya 10 atau 60, tergantung tombol toko yang Anda pakai.',
      mode: 'Yang ditampilkan sebagai pace Anda: rata-rata ({avg}), pace saat ini ({now}), atau keduanya bergantian.',
      swap: 'Jika keduanya bergantian, berapa detik masing-masing tampil.',
      noTotal: 'Garmin Connect juga menyimpan grafik yang menggabungkan waktu dan jarak Anda. Aktifkan ini jika tidak menginginkannya.',
      nothing: 'Tidak ada yang dikirim ke Garmin Connect. Di jam tangan, semuanya tetap sama.',
      note: 'Beberapa jam tangan punya lebih sedikit pengaturan: maksimal 3 target, dan tanpa pengingat.'
    },
    'football-matches': {
      code: 'Kode yang ditampilkan jam tangan saat pertama kali. Dengan kode ini, Anda bisa mengganti tim kapan saja di {page}. Kodenya sendiri tidak bisa diubah.',
      competition: 'Nama liga atau piala, pada pertandingan berikutnya dan yang sedang berlangsung.',
      venue: 'Stadion pertandingan berikutnya, jika sudah diketahui.',
      kickoff: 'Kapan pertandingan Anda berikutnya dimulai.',
      teams: 'Nama lengkap tim. Nonaktifkan untuk menampilkan singkatan tiga huruf.',
      seconds: 'Menampilkan detik di samping waktu, selama Anda melihat layarnya.',
      format: 'Mengikuti yang dipakai jam tangan, atau selalu format 24 jam, atau selalu AM dan PM.',
      previous: 'Hasil terakhir tetap ada di layar, di atas pertandingan berikutnya.',
      sides: 'Dua angka di bawah tanggal. Pilih langkah, kalori, cuaca, waktu pasang surut berikutnya, dan lainnya. Daftarnya tergantung pada apa yang bisa diukur jam tangan Anda.',
      note: 'Layar kecil punya lebih sedikit ruang, jadi di beberapa jam tangan tidak ada nama lengkap tim atau pertandingan sebelumnya.'
    },
    'route-silhouette': {
      title: 'Fungsi setiap pengaturan di versi gratis',
      premium: 'Tidak ada yang perlu diatur di sini. Ini alamat versi Premium di toko.',
      seconds: 'Menampilkan detik di samping waktu, selama Anda melihat layarnya.',
      background: 'Warna latar belakang.',
      numbers: 'Warna waktu, tanggal, dan angka-angka.',
      route: 'Warna gambar rute.',
      units: 'Apakah jarak, pace, dan kecepatan ditampilkan dalam kilometer atau mil.',
      show: 'Yang mana yang tampil di samping waktu aktivitas Anda.'
    },
    'premium-route-silhouette': {
      title: 'Fungsi setiap pengaturan di Premium',
      layout: 'Susunan layarnya.',
      activity: 'Aktivitas mana yang tampil. Ikuti yang terbaru, tetap di yang sekarang, atau tampilkan yang Anda pilih lewat tautan.',
      link: 'Alamat aktivitas yang Anda pilih, untuk opsi di atas. Tempelkan tautan salah satu aktivitas Strava Anda sendiri. Ini hanya bisa dilakukan di ponsel.',
      fields: 'Apa yang ditampilkan setiap angka di samping rute. Bisa tentang aktivitas, seperti jarak, pace, dan waktu, atau tentang hari Anda, seperti langkah, detak jantung, dan waktu pasang surut berikutnya.',
      bottom: 'Tiga angka di bagian bawah, dari daftar yang sama. Pilih <b>{none}</b> untuk mengosongkannya.',
      separators: 'Garis tipis di antara bagian-bagian layar.',
      show: 'Yang mana yang tampil di setiap tempat bertuliskan <b>{paceSpeed}</b>.',
      seconds: 'Menampilkan detik di samping waktu, selama Anda melihat layarnya.',
      always: 'Apa yang tetap tampil saat layar meredup, di jam tangan dengan layar yang selalu menyala. Waktu selalu ada.',
      route: 'Warna gambar rute.',
      numbers: 'Warna waktu dan angka-angka.',
      labels: 'Warna kata-kata kecil, seperti {body}, dan satuannya.',
      accent: 'Warna detail, seperti tanggal.',
      low: 'Untuk jam tangan tanpa layar AMOLED. Saat Anda tidak melihatnya, pertahankan seluruh tampilan jam, atau hanya rute dan waktu.',
      background: 'Gambar latar belakang. Yang namanya diawali Auto berganti antara siang dan malam mengikuti matahari.',
      note: 'Beberapa jam tangan punya lebih sedikit pengaturan. Gambar latar, misalnya, memerlukan jam tangan dengan memori lebih besar.'
    },
    'live-pace-speed-calculator': {
      count: 'Berapa target yang tampil sekaligus. Makin sedikit, angkanya makin besar. Nilai awalnya 3 atau 5, tergantung tombol toko yang Anda pakai.',
      goal: 'Satu target terdiri dari jarak, dalam meter, dan waktu yang ingin Anda capai.',
      rotate: 'Berguna saat target Anda lebih banyak daripada yang muat di layar. Setelah semua yang terlihat berakhir, yang pertama memberi tempat untuk target berikutnya di daftar.',
      window: 'Pace saat ini adalah rata-rata dari beberapa detik terakhir, dan di sini Anda menentukan berapa detik. Inilah yang membuat target berwarna putih atau merah. Makin banyak detik, angkanya makin stabil. Makin sedikit, makin cepat berubah.',
      swap: 'Berapa detik masing-masing tampil saat dua hal bergantian: pace rata-rata dan pace saat ini, atau jarak dan waktu sebuah target.'
    }
  }
};
