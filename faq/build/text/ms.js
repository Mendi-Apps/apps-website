/* The words of /faq/ms/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Soalan lazim',
    description: 'Cara menggunakan aplikasi Garmin daripada M. Mendelson, langkah demi langkah dan bergambar.'
  },
  top: { pick: 'Pilih soalan, dan jawapannya akan terus dipaparkan di bawahnya.' },
  controls: { play: 'Mainkan', pause: 'Jeda', again: 'Mula semula', distance: 'Jarak yang telah dilalui' },
  groups: { apps: 'Semua aplikasi', 'watch-faces': 'Muka jam', 'data-fields': 'Medan data' },
  general: {
    'not-showing': {
      title: 'Saya sudah memasang aplikasi, tetapi ia tidak muncul pada jam tangan. Apa yang perlu saya buat?',
      has: 'Muka jam, medan data dan “IQ!” pada skrin',
      intro: 'Selepas dipasang, aplikasi tidak terus muncul pada skrin. Aplikasi perlu sampai ke jam tangan dahulu, kemudian anda pilih tempat untuk menggunakannya.',
      cards: {
        sync: {
          title: 'Sudahkah aplikasi sampai ke jam tangan?',
          text: 'Aplikasi menunggu penyegerakan seterusnya. Dekatkan jam tangan dengan telefon, buka aplikasi Connect IQ, ketik jam tangan anda, kemudian buka senarai muka jam atau medan data. Aplikasi anda sepatutnya ada dalam senarai itu.',
          note: 'Ada lebih daripada satu jam tangan? Pastikan jam tangan yang betul dipilih di situ.',
          alt: 'Aplikasi dipasang pada telefon. Kemudian jam tangan disegerakkan, dan aplikasi itu ada di situ.'
        },
        face: {
          title: 'Muka jam: pilih dahulu',
          text: 'Muka jam hanya muncul selepas anda memilihnya pada jam tangan. Contohnya dengan Route Silhouette:',
          note: 'Sesetengah jam tangan hanya boleh menyimpan beberapa muka jam, jadi mungkin anda perlu membuang satu dahulu.',
          alt: 'Pada jam tangan: tekan lama MENU, buka “Watch Face”, pergi ke Route Silhouette dan pilih “Apply”.'
        },
        field: {
          title: 'Medan data: berikan skrin',
          text: 'Medan data bukan aplikasi yang anda buka sendiri. Tempatnya dalam aktiviti, pada skrin yang anda tambah. Contohnya dengan Pacer:',
          note: 'Garmin membenarkan sehingga 2 medan data Connect IQ pada satu masa.',
          alt: 'Pada jam tangan: tekan lama MENU, buka tetapan sesuatu aktiviti, tambah skrin data dengan 1 medan dan pilih Pacer.'
        },
        iq: {
          title: 'Yang muncul ialah “IQ!”',
          text: 'Garmin memaparkan tanda ini apabila jam tangan menunggu kemas kini, atau apabila ada masalah dengan aplikasi. Kemas kini jam tangan anda. Jika tanda itu masih ada, buang aplikasi itu dalam aplikasi Connect IQ, segerakkan, pasang semula dan segerakkan sekali lagi.',
          note: 'Muncul lagi? Beritahu saya: buka halaman aplikasi itu di kedai Connect IQ, pilih pilihan untuk melaporkan masalah, dan nyatakan jam tangan yang anda pakai.',
          alt: 'Jam tangan memaparkan “IQ!”. Selepas kemas kini, muka jam itu muncul.'
        }
      },
      list: {
        empty: ['Sudah muncul, tetapi tanpa laluan atau tanpa perlawanan', 'Jam tangan anda belum disambungkan ke Strava, atau pasukan anda belum dipilih. Lihat [penyelesaian untuk Route Silhouette](#route-silhouette-trouble) atau [langkah untuk Football Matches](#football-matches-code).'],
        asks: ['Sudah muncul, tetapi meminta kod daripada kzl.io', 'Tempoh percubaan percuma sudah tamat. Lihat [cara menyelesaikan masalah pembelian atau percubaan](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Bagaimanakah cara menukar rupa dan pilihan aplikasi?',
      has: 'Pada telefon, atau terus pada jam tangan',
      intro: 'Pada telefon sentiasa boleh. Untuk muka jam, pada kebanyakan jam tangan anda juga boleh menukarnya terus di situ.',
      start: 'START',
      customize: 'Customize',
      cards: {
        phone: {
          title: 'Pada telefon',
          text: 'Dalam aplikasi Connect IQ, ketik jam tangan anda, kemudian buka senarai muka jam atau medan data. Pilih aplikasinya, ketik <b>Tetapan</b>, ubah apa yang anda mahu dan simpan.',
          alt: 'Pada telefon, warna laluan berubah daripada merah kepada putih. Kemudian warnanya berubah juga pada jam tangan.'
        },
        watch: {
          title: 'Terus pada jam tangan',
          text: 'Hanya untuk muka jam, pada kebanyakan jam tangan:',
          note: 'Jika tiada “Customize” di situ, gunakan telefon.',
          alt: 'Pada jam tangan: tekan lama MENU, buka “Watch Face”, tekan START, pilih “Customize” dan tukar warna laluan kepada putih.'
        }
      },
      list: {
        same: ['Saya sudah ubah, tetapi tiada apa-apa berlaku', 'Simpan perubahan sebelum keluar daripada tetapan, dan dekatkan telefon dengan jam tangan. Untuk medan data, perubahan berkuat kuasa apabila anda membuka aktiviti yang seterusnya.'],
        each: ['Apakah fungsi setiap pilihan?', 'Penerangannya satu demi satu ada di hujung jawapan setiap aplikasi:']
      }
    },
    'trial-or-not': {
      title: 'Butang kedai yang mana patut saya pilih, “{try}” atau “{gpay}”?',
      has: 'Dengan percubaan percuma (Kiezel Pay) atau tanpa percubaan (Garmin Pay)',
      intro: 'Aplikasinya sama sahaja, dan anda hanya membayar sekali, tanpa langganan. Bezanya hanya siapa yang menguruskan pembayaran: Kiezel Pay atau Garmin.',
      list: {
        trial: ['Percubaan percuma', '{h} jam. Selepas itu, terpulang kepada anda.', 'Tiada. Anda membayar, dan aplikasi itu menjadi milik anda.'],
        where: ['Tempat membayar', 'Di [kzl.io/code](https://kzl.io/code), melalui telefon atau komputer. Masukkan kod yang dipaparkan pada jam tangan anda.', 'Terus di kedai Connect IQ, dengan akaun Garmin anda.'],
        ways: ['Cara membayar', 'Kad dan PayPal, serta cara lain bergantung pada negara anda. Pilihannya lebih banyak di sini.', 'Visa, Mastercard, American Express dan Discover, di negara tempat Garmin menjual aplikasi.'],
        memory: ['Jam tangan dengan memori kecil', 'Aplikasi ini turut membawa bahagian yang menguruskan lesen anda, dan itu mengambil memori. Jadi pada jam tangan ini, aplikasinya mungkin lebih ringkas sedikit, atau tidak tersedia dengan cara ini.', 'Lesen diuruskan oleh kedai, jadi semua memori boleh digunakan oleh aplikasi. Sebab itulah aplikasinya tersedia untuk lebih banyak jam tangan.'],
        again: ['Memasang semula', 'Anda tidak membayar dua kali. Buka kuncinya di [kzl.io/unlock](https://kzl.io/unlock), dengan e-mel yang anda gunakan semasa membayar.', 'Anda tidak membayar dua kali. Aplikasi boleh digunakan pada semua jam tangan yang serasi dalam akaun Garmin anda.'],
        back: ['Wang dikembalikan', 'Dalam tempoh 30 hari, melalui [khidmat bantuan Kiezel Pay](https://kiezelpay.com/contact).', 'Dalam tempoh 48 jam, dalam aplikasi Connect IQ.']
      },
      notes: [
        'Garmin Pay juga ialah nama dompet digital untuk membayar di kedai dengan jam tangan. Anda tidak perlu mengaktifkannya pada jam tangan untuk membeli aplikasi.',
        'Masih tidak pasti? Pilih yang paling sesuai untuk anda, kerana aplikasinya sama. Jika jam tangan anda tiada pada salah satu halaman, cuba yang satu lagi. Dan jika anda sudah membelinya, lihat [cara menyelesaikan masalah pembelian atau percubaan](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Bagaimanakah cara menyelesaikan masalah pembelian atau percubaan?',
      has: 'Kod, pembayaran, resit dan bayaran balik',
      intro: 'Cari yang sesuai dengan masalah anda. Sesetengah jawapan bergantung pada butang kedai yang anda gunakan: “{try}” bermaksud melalui Kiezel Pay, dan “{gpay}” bermaksud melalui Garmin.',
      list: {
        over: ['Jam tangan saya memaparkan kod daripada kzl.io', 'Tempoh percuma {h} jam anda sudah tamat. Untuk terus menggunakan aplikasi, buka [kzl.io/code](https://kzl.io/code), masukkan kod daripada jam tangan dan bayar di situ. Pastikan jam tangan kekal bersambung dengan telefon, dan aplikasi akan terbuka sendiri dalam masa 5 minit. Tidak jadi? Buang sahaja aplikasi itu. Anda tidak akan dicaj secara automatik.'],
        expired: ['Kod tidak berfungsi', 'Setiap kod sah selama satu jam. Mulakan semula jam tangan untuk mendapatkan kod baharu, dan pastikan anda memasukkan kod yang sedang dipaparkan pada skrin.'],
        other: ['Saya mahu membayar dengan cara yang satu lagi', 'Pasang semula aplikasi dengan butang kedai yang satu lagi, kemudian buang yang pertama. Lihat [perbandingan kedua-duanya](#trial-or-not).'],
        paid: ['Saya sudah membayar, tetapi kod masih diminta', 'Buka [kzl.io/unlock](https://kzl.io/unlock), kemudian masukkan kod daripada jam tangan dan e-mel yang anda gunakan semasa membayar. E-mel itu mesti sama. Yang anda beli itu pakej aplikasi (bundle)? Lihat [cara membuka kunci aplikasi di dalamnya](#bundle).'],
        none: ['Saya membayar di kedai, tetapi tidak menerima kod', 'Anda tidak memerlukan kod. Dengan “{gpay}”, aplikasi sudah terbuka sejak awal. Jika yang memaparkan kod ialah Route Silhouette atau Football Matches, itu bukan tentang pembayaran: kod itu untuk [menyambungkan Strava](#route-silhouette-strava) atau [memilih pasukan anda](#football-matches-teams).'],
        receipt: ['Saya mencari pembelian lama atau resitnya', 'Dengan Kiezel Pay, lihat di [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Dengan Garmin, buka aplikasi Connect IQ, ketik gambar profil anda dan buka sejarah pembelian.'],
        back: ['Saya mahu wang saya dikembalikan', 'Dengan Kiezel Pay, hubungi [khidmat bantuannya](https://kiezelpay.com/contact) dalam tempoh 30 hari. Dengan Garmin, hadnya 48 jam: dalam sejarah pembelian pada aplikasi Connect IQ, pilih aplikasi itu, laporkan masalah dan minta bayaran balik.'],
        free: ['Aplikasi yang mana percuma?', '{free}. Tiada apa-apa yang perlu dibuka kuncinya.']
      }
    },
    bundle: {
      title: 'Saya sudah membeli pakej aplikasi (bundle), tetapi jam tangan masih meminta saya membeli. Apakah yang perlu saya lakukan?',
      has: 'Cara membuka kunci setiap aplikasi dengan pembelian Kiezel Pay anda',
      intro: 'Anda tidak perlu membayar apa-apa lagi. Setiap aplikasi dalam pakej mempunyai percubaan percuma {h} jam yang tersendiri, dan apabila tempoh itu tamat, jam tangan memaparkan kod. Ketika itulah anda membuka kunci aplikasi, sekali sahaja, dengan pembelian yang sudah anda buat.',
      cards: {
        code: {
          title: 'Buka alamat yang dipaparkan pada jam tangan',
          text: 'Alamatnya [kzl.io/code](https://kzl.io/code). Buka pada telefon atau komputer.',
          alt: 'Percubaan percuma sebuah aplikasi tamat, dan jam tangan memaparkan alamat kzl.io/code serta kod.'
        },
        choose: {
          title: 'Pilih “Already Purchased”',
          text: 'Jangan masukkan kod pada halaman pertama ini, kerana halaman ini membawa kepada pembelian baharu. Ketik <b>Already Purchased</b> (sudah dibeli).',
          alt: 'Pada telefon, halaman meminta kod, dan sebatang jari mengetik Already Purchased.'
        },
        unlock: {
          title: 'Masukkan e-mel dan kod',
          text: 'Gunakan e-mel yang anda pakai semasa membeli pakej dan kod yang sedang dipaparkan pada jam tangan. Kemudian ketik <b>Unlock</b> (buka kunci).',
          alt: 'Pada telefon, e-mel dan kod sudah diisi, dan sebatang jari mengetik Unlock.'
        },
        open: {
          title: 'Tunggu sehingga aplikasi terbuka',
          text: 'Paling lama 5 minit. Pastikan jam tangan kekal bersambung dengan telefon, dan telefon dengan Internet.',
          note: 'Kod masih ada? Jika itu medan data, keluar daripada aktiviti dan buka semula.',
          alt: 'Kod hilang daripada skrin jam tangan, dan aplikasi kembali.'
        }
      },
      list: {
        each: ['Perlukah saya melakukannya untuk semua aplikasi?', 'Ya, sekali untuk setiap aplikasi, apabila aplikasi itu memintanya. E-melnya sentiasa sama, dan kodnya ialah kod yang dipaparkan oleh aplikasi itu. Jika pakej anda merangkumi aplikasi yang saya keluarkan kemudian, caranya sama.'],
        none: ['Salah satu aplikasi tidak memaparkan kod', 'Kalau begitu, tiada apa-apa yang perlu dilakukan. Aplikasi itu masih dalam percubaan percuma, atau kuncinya sudah dibuka.'],
        expired: ['Halaman tidak menerima kod itu', 'Setiap kod sah selama satu jam. Mulakan semula jam tangan untuk mendapatkan kod baharu.'],
        email: ['Halaman menyatakan saya belum membeli', 'Pastikan e-mel itu ialah e-mel yang menerima resit pakej, dan aplikasi ini termasuk dalam pakej itu. Jika semuanya betul, hubungi [khidmat bantuan Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['Kedai meminta saya membayar sebelum memasang', 'Itu versi “{gpay}”, yang dibayar kepada Garmin. Pakej anda daripada Kiezel Pay: pasang aplikasi dengan butang “{try}”.']
      }
    },
    internet: {
      title: 'Mengapakah aplikasi meminta kebenaran untuk menggunakan Internet?',
      has: 'Apa kegunaannya, dan aplikasi yang tidak memerlukannya',
      intro: 'Kerana aplikasi memerlukan sesuatu yang tiada pada jam tangan anda. Sambungannya melalui telefon, dan sebabnya hanya tiga.',
      list: {
        license: ['Untuk menguruskan lesen anda', 'Semua aplikasi yang dipasang dengan “{try}” memerlukannya, untuk mengira tempoh percubaan dan untuk membuka kunci apabila anda membayar.'],
        data: ['Untuk mendapatkan maklumat dari luar', 'Contohnya laluan anda daripada Strava, keputusan perlawanan, atau air pasang surut yang seterusnya pada muka jam. Tracker menggunakannya untuk menunjukkan aktiviti anda kepada orang yang mengikuti anda.'],
        usage: ['Untuk menghantar sedikit rekod penggunaan', 'Contohnya, jam tangan yang digunakan dengan aplikasi itu. Lihat [apa yang dikumpulkan](#usage-data).'],
        offline: ['Ada yang langsung tidak memintanya', 'Dengan “{gpay}”, aplikasi itu ialah {offline}.']
      }
    },
    'usage-data': {
      title: 'Adakah aplikasi mengumpulkan data tentang penggunaan saya?',
      has: 'Apa yang dikumpulkan, dan apa yang tidak pernah dikumpulkan',
      intro: 'Ya, sedikit: contohnya model jam tangan, bahasanya, serta tahun lahir dan jantina dalam profil Garmin anda. Nama, e-mel dan akaun Garmin anda tidak pernah dikumpulkan. Data ini tidak pernah dijual atau digunakan untuk iklan. Dasar privasi menerangkan semuanya, termasuk cara meminta supaya data anda dipadamkan.',
      read: 'Baca dasar privasi'
    }
  },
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
        text: 'Kedua-dua butang membuka kedai Connect IQ dan memberikan Pacer yang sama. Versi percubaan percuma tersedia untuk lebih sedikit jam tangan, jadi jika jam tangan anda tiada di situ, gunakan butang yang satu lagi. Selepas itu, tunggu jam tangan selesai disegerakkan.',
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
      hr: ['Lengkok berwarna', 'Kadar denyutan jantung anda dan zonnya, pada kebanyakan jam tangan bulat dengan skrin berwarna. Anda boleh mematikannya dalam tetapan.']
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
  },
  'live-time-predictor': {
    title: 'Bagaimanakah cara menggunakan Live Time Predictor?',
    intro: 'Menunjukkan masa tamat anda untuk sehingga 5 jarak serentak, semasa anda masih di pertengahan jalan. Rekod baharu hari ini? Anda akan nampak tandanya dari awal lagi.',
    sports: 'Bukan untuk larian sahaja. Live Time Predictor berfungsi dalam semua aktiviti yang mengukur jarak, seperti berbasikal, berjalan kaki atau mendaki.',
    race: {
      label: 'Contoh: larian 10 km, dengan rekod peribadi 52:00',
      alt: 'Jam tangan dengan Live Time Predictor di km 6, dalam masa 31:30. 5 km berwarna hijau, tamat dalam 26:30. Anggarannya 52:30 untuk 10 km, 1:18:45 untuk 15 km, 1:50:45 untuk 21.1 km dan 3:41:31 untuk 42.2 km.',
      says: [
        'Anda bermula dengan santai. Jika begini seterusnya, 10 km akan tamat dalam kira-kira 55 minit.',
        'Anda melajukan larian kepada 5:00 setiap km, dan semua anggaran mula menurun.',
        '5 km dalam 26:30. Warnanya bertukar hijau, dan masa anda kekal di situ.',
        'Masa untuk 10 km terus menurun. Sekarang sudah di bawah 53 minit.',
        '10 km dalam 52:00: sama dengan rekod anda.',
        'Kekalkan, dan ini akan menjadi rekod baharu.',
        '10 km dalam 51:30, rekod baharu anda. Jarak yang lebih jauh menunjukkan keputusan yang boleh dicapai dengan pace ini.'
      ]
    },
    steps: {
      title: 'Sedia dalam 4 langkah',
      install: {
        title: 'Pasang',
        text: 'Butang ini membuka kedai Connect IQ. Live Time Predictor percuma. Selepas itu, tunggu jam tangan selesai disegerakkan.',
        alt: 'Aplikasi dihantar dari telefon ke jam tangan.'
      },
      distances: {
        title: 'Pilih jarak anda',
        text: 'Nilai asalnya 5, 10, 15, 21.1 dan 42.2 km. Jika itu yang anda mahu, langkau langkah ini. Untuk menukarnya, buka Live Time Predictor dalam aplikasi Connect IQ pada telefon dan ketik <b>Tetapan</b>. Pilih bilangan jarak pada skrin, sehingga 5, kemudian isikan setiap satu dalam meter.',
        note: 'Ada juga sehingga 3 peringatan. Setiap beberapa minit atau meter, jam tangan bergetar dan memaparkan mesej yang anda tulis, contohnya peringatan untuk minum.',
        alt: 'Tetapan pada telefon: 5 jarak pada skrin, iaitu 5000, 10000, 15000, 21097 dan 42195 meter.'
      },
      add: {
        title: 'Berikan Live Time Predictor skrinnya sendiri',
        text: 'Pada jam tangan, pilih aktiviti yang anda mahu, contohnya larian (Run), dan tambah skrin data khas untuk Live Time Predictor dengan satu medan sahaja:',
        note: 'Ulangi langkah ini bagi setiap aktiviti yang anda mahu gunakan dengan Live Time Predictor. Nama menu di sini dalam bahasa Inggeris dan berbeza sedikit mengikut jam tangan. Pada Instinct 2, pilih susun atur dengan dua medan.',
        alt: 'Menu jam tangan satu demi satu, hingga ke Live Time Predictor.'
      },
      go: {
        title: 'Mula',
        text: 'Mulakan aktiviti anda dan tatal ke skrin Live Time Predictor. Anggarannya menemani anda sepanjang jalan.',
        alt: 'Jam tangan menatal dari skrin data lain ke skrin Live Time Predictor.'
      }
    },
    parts: {
      title: 'Maksud setiap nombor',
      alt: 'Skrin Live Time Predictor di km 6 dalam contoh.',
      dist: ['Jarak', 'Jarak yang telah anda lalui.'],
      own: ['Pace purata anda', 'Hijau apabila anda sedang lebih laju daripada purata itu, merah apabila lebih perlahan.'],
      reached: ['Jarak yang sudah dicapai', 'Warnanya bertukar hijau, dan masa anda pada jarak itu kekal pada skrin.'],
      next: ['Jarak yang seterusnya', 'Masa anda pada setiap jarak, jika pace purata dikekalkan.'],
      time: ['Masa', 'Masa anda setakat ini.']
    }
  },
  tracker: {
    title: 'Bagaimanakah cara menggunakan Tracker Data Field?',
    intro: 'Keluarga dan rakan boleh mengikuti aktiviti anda dari mana-mana sahaja, melalui telefon atau komputer. Mereka tidak memerlukan aplikasi atau akaun, cukup dengan satu halaman dan Track ID anda.',
    sports: 'Bukan untuk larian sahaja. Tracker berfungsi dalam semua aktiviti yang mengukur jarak, seperti berbasikal, berjalan kaki atau mendaki.',
    race: {
      label: 'Contoh: apa yang dilihat oleh pengikut anda semasa anda berlari 10 km',
      alt: 'Telefon dengan halaman yang dibuka oleh pengikut anda, di km 4.81 dalam contoh: 25:00, pace purata 5:11 setiap km, status “Merakam”, dan kemas kini seterusnya dalam 5:00.',
      says: [
        'Anda bermula. Setiap 5 minit, jam tangan menghantar nombor anda.',
        'Kemas kini pertama: 0.95 km dalam 5:00.',
        'Anda terus bergerak, dan halaman mengira detik ke kemas kini seterusnya.',
        'Selepas 25 minit, pengikut anda melihat 4.81 km pada 5:11 setiap km.',
        'Mereka tidak perlu berbuat apa-apa. Nombornya berubah sendiri.',
        'Tamat: 10 km dalam 50:30. Pengikut anda pun tahu.'
      ]
    },
    steps: {
      title: 'Sedia dalam 5 langkah',
      install: {
        title: 'Pasang',
        text: 'Kedua-dua butang membuka kedai Connect IQ dan memberikan Tracker yang sama. Sesetengah jam tangan hanya ada pada salah satu butang, jadi jika jam tangan anda tiada di situ, gunakan butang yang satu lagi. Selepas itu, tunggu jam tangan selesai disegerakkan.',
        alt: 'Aplikasi dihantar dari telefon ke jam tangan.'
      },
      add: {
        title: 'Berikan Tracker skrinnya sendiri',
        text: 'Pada jam tangan, pilih aktiviti yang anda mahu, contohnya larian (Run), dan tambah skrin data khas untuk Tracker dengan satu medan sahaja:',
        note: 'Ulangi langkah ini bagi setiap aktiviti yang anda mahu gunakan dengan Tracker. Nama menu di sini dalam bahasa Inggeris dan berbeza sedikit mengikut jam tangan. Pada Instinct 2, pilih susun atur dengan dua medan.',
        alt: 'Menu jam tangan satu demi satu, hingga ke Tracker Data Field.'
      },
      share: {
        title: 'Kongsi Track ID anda',
        text: 'Buka aktiviti dan tatal ke skrin Tracker. Kod di situ ialah Track ID anda. Hantar kod itu kepada pengikut anda, bersama alamat <b>apps.mmendelson.com/tracker</b>. Kodnya sama bagi setiap aktiviti, jadi cukup sekali sahaja.',
        note: 'Mahu yang baharu? Dalam aplikasi Connect IQ pada telefon, buka Tracker, ketik Tetapan dan hidupkan pilihan untuk mencipta Track ID baharu. Aktiviti yang seterusnya menggunakan yang baharu, kemudian pilihan itu mati sendiri, jadi Track ID baharu itu kekal.',
        alt: 'Jam tangan memaparkan Track Id: 7K2QX. Kod itu dihantar kepada seorang rakan melalui mesej, bersama alamat halaman.'
      },
      follow: {
        title: 'Pengikut anda memasukkannya',
        text: 'Mereka membuka halaman, memasukkan Track ID anda dan mengetik <b>{track}</b>. Itu sahaja. Selepas itu, halaman dikemas kini sendiri setiap 5 minit.',
        note: 'Apabila aktiviti baru bermula, nombor pertama mungkin mengambil masa sehingga 10 minit untuk muncul.',
        alt: 'Pada halaman, seorang rakan memasukkan 7K2QX dan mengetik “Jejak”. Nombor aktiviti muncul, dan berubah setiap 5 minit.'
      },
      go: {
        title: 'Mula',
        text: 'Mulakan aktiviti anda dan bawa telefon, bersambung dengan jam tangan dan Internet. Telefonlah yang menghantar nombor anda.',
        note: 'Pada penghujungnya, biarkan kira-kira 5 minit antara berhenti dengan menyimpan, supaya pengikut anda mendapat nombor terakhir. Mereka boleh melihatnya sehingga 24 jam.',
        alt: 'Jam tangan menatal dari skrin data lain ke skrin dengan Track ID.'
      }
    },
    parts: {
      title: 'Apa yang dilihat oleh pengikut anda',
      alt: 'Nombor pada halaman di km 4.81 dalam contoh.',
      next: ['Kemas kini seterusnya', 'Berapa lama lagi sebelum halaman memaparkan nombor baharu dengan sendirinya.'],
      clock: ['Waktu pada jam tangan anda', 'Bila jam tangan menghantar nombor ini. Jika zon waktunya berbeza, ini ialah waktu di tempat anda, bukan di tempat mereka.'],
      elapsed: ['Masa berlalu', 'Sudah berapa lama anda beraktiviti, tanpa mengira jeda.'],
      pace: ['Pace dan kelajuan', 'Purata anda sejak mula.'],
      dist: ['Jarak', 'Jarak yang telah anda lalui.'],
      heart: ['Kadar denyutan jantung', 'Purata anda sejak mula.'],
      laps: ['Pusingan', 'Pusingan yang sedang anda jalani. Jika jam tangan mencatat satu pusingan setiap km, itu juga kilometer yang sedang anda lalui.'],
      status: ['Status', 'Sama ada anda sedang bergerak, berhenti seketika, atau sudah tamat.'],
      note: 'Di bawahnya, halaman juga memaparkan jam tangan yang anda pakai dan sukan yang sedang anda lakukan.'
    }
  },
  'live-predictor-premium': {
    title: 'Bagaimanakah cara menggunakan Live Predictor Premium?',
    intro: 'Pilih sehingga 5 sasaran, setiap satunya jarak atau masa. Skrin menunjukkan masa anda pada setiap jarak, dan sejauh mana anda akan sampai dalam setiap tempoh, berdasarkan prestasi anda setakat ini.',
    sports: 'Bukan untuk larian sahaja. Live Predictor Premium berfungsi dalam semua aktiviti yang mengukur jarak, seperti berbasikal, berjalan kaki atau mendaki, dengan pace atau kelajuan pada skrin.',
    race: {
      label: 'Contoh: 5 km, 30 minit dan 10 km dalam satu larian',
      alt: 'Jam tangan dengan Live Predictor Premium di km 5.4, dalam masa 28:06. 5 km berwarna hijau, tamat dalam 26:10. Anggarannya 5.77 km dalam 30 minit, dan 52:02 untuk 10 km.',
      says: [
        'Anda bermula dengan santai. Jika begini seterusnya, 10 km akan tamat dalam kira-kira 53 minit.',
        'Anda melajukan larian kepada 4:50 setiap km, dan ketiga-tiganya bertambah baik.',
        'Sasaran pertama: 5 km dalam 26:10. Warnanya bertukar hijau dan kekal di situ.',
        'Sasaran seterusnya ialah masa. Sejauh mana anda sampai dalam 30 minit?',
        '5.79 km. Yang ini pun sudah tamat.',
        'Tinggal 10 km, dan masanya terus menurun.',
        '10 km dalam 50:20. Ketiga-tiga keputusan anda kekal pada skrin.'
      ]
    },
    steps: {
      title: 'Sedia dalam 4 langkah',
      install: {
        title: 'Pasang',
        text: 'Kedua-dua butang membuka kedai Connect IQ dan memberikan Live Predictor Premium yang sama. Sesetengah jam tangan hanya ada pada salah satu butang, jadi jika jam tangan anda tiada di situ, gunakan butang yang satu lagi. Selepas itu, tunggu jam tangan selesai disegerakkan.',
        alt: 'Aplikasi dihantar dari telefon ke jam tangan.'
      },
      targets: {
        title: 'Pilih sasaran anda',
        text: 'Pada telefon, buka Live Predictor Premium dalam aplikasi Connect IQ dan ketik <b>Tetapan</b>. Pilih bilangan sasaran yang anda mahu, kemudian isikan setiap jarak dalam meter. Lebih suka masa? Hidupkan suis di atas jarak itu, kemudian isikan jam, minit dan saatnya.',
        note: 'Sesetengah jam tangan membenarkan paling banyak 3 sasaran. Kebanyakannya juga ada sehingga 3 peringatan: setiap beberapa minit atau meter, jam tangan bergetar dan memaparkan mesej yang anda tulis, contohnya peringatan untuk minum. Di situ juga anda boleh bertukar daripada pace kepada kelajuan.',
        alt: 'Tetapan pada telefon: 3 sasaran, iaitu 5000 meter, 30 minit dan 10000 meter.'
      },
      add: {
        title: 'Berikan Live Predictor Premium skrinnya sendiri',
        text: 'Pada jam tangan, pilih aktiviti yang anda mahu, contohnya larian (Run), dan tambah skrin data khas untuk Live Predictor Premium dengan satu medan sahaja:',
        note: 'Ulangi langkah ini bagi setiap aktiviti yang anda mahu gunakan dengan Live Predictor Premium. Nama menu di sini dalam bahasa Inggeris dan berbeza sedikit mengikut jam tangan. Pada Instinct 2, pilih susun atur dengan dua medan.',
        alt: 'Menu jam tangan satu demi satu, hingga ke Live Predictor Premium.'
      },
      go: {
        title: 'Mula',
        text: 'Mulakan aktiviti anda dan tatal ke skrin Live Predictor Premium. Anggarannya menemani anda sepanjang jalan.',
        alt: 'Jam tangan menatal dari skrin data lain ke skrin Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Maksud setiap nombor',
      alt: 'Skrin Live Predictor Premium di km 5.4 dalam contoh.',
      dist: ['Jarak', 'Jarak yang telah anda lalui.'],
      own: ['Pace anda', 'Purata anda ({avg}). Hijau apabila anda sedang lebih laju daripada purata itu, merah apabila lebih perlahan. Dalam tetapan, anda boleh memaparkan pace semasa ({now}) sebagai ganti, atau kedua-duanya bersilih ganti.'],
      reached: ['Sasaran yang sudah dicapai', 'Warnanya bertukar hijau, dan keputusan anda kekal pada skrin.'],
      byTime: ['Sasaran masa yang seterusnya', 'Sejauh mana anda sampai dalam masa itu, jika pace purata dikekalkan.'],
      byDistance: ['Sasaran jarak yang seterusnya', 'Masa anda pada jarak itu, jika pace purata dikekalkan.'],
      time: ['Masa', 'Masa anda setakat ini.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Bagaimanakah cara menggunakan Live Pace Speed Calculator?',
    intro: 'Tetapkan sehingga 5 sasaran, setiap satu dengan jarak dan masa. Skrin menunjukkan pace yang diperlukan oleh setiap sasaran dari tempat anda sekarang, dan warnanya menunjukkan sama ada anda sudah cukup laju.',
    sports: 'Bukan untuk larian sahaja. Live Pace Speed Calculator berfungsi dalam semua aktiviti yang mengukur jarak, seperti berbasikal, berjalan kaki atau mendaki, dengan pace atau kelajuan pada skrin.',
    race: {
      label: 'Contoh: 5 km dalam 26:00, dan 10 km dalam 52:00 atau malah 50:00',
      alt: 'Jam tangan dengan Live Pace Speed Calculator di km 7, dalam masa 35:52. 5 km berwarna hijau, tamat dalam 25:40. 10 km dalam 52:00 memerlukan 5:22 setiap km, berwarna putih. 10 km dalam 50:00 memerlukan 4:42 setiap km, berwarna merah.',
      says: [
        'Anda bermula pada 5:20 setiap km. Ketiga-tiga sasaran memerlukan pace yang lebih laju, jadi semuanya merah.',
        'Anda melajukan larian kepada 4:50. Sekarang sudah cukup untuk semuanya, dan warnanya bertukar putih.',
        '5 km dalam 25:40. Sasaran pertama bertukar hijau, dengan masa anda.',
        'Pada 5:06 setiap km, 52:00 masih boleh dicapai. Untuk 50:00, ia belum cukup.',
        'Masa 50 minit tamat di km 9.77. Sasaran itu berakhir dengan warna merah.',
        'Yang satu lagi masih boleh dikejar.',
        '10 km dalam 51:10. Dua daripada tiga sasaran tercapai.'
      ]
    },
    steps: {
      title: 'Sedia dalam 4 langkah',
      install: {
        title: 'Pasang',
        text: 'Kedua-dua butang membuka kedai Connect IQ dan memberikan Live Pace Speed Calculator yang sama. Sesetengah jam tangan hanya ada pada salah satu butang, jadi jika jam tangan anda tiada di situ, gunakan butang yang satu lagi. Selepas itu, tunggu jam tangan selesai disegerakkan.',
        alt: 'Aplikasi dihantar dari telefon ke jam tangan.'
      },
      goals: {
        title: 'Tetapkan sasaran anda',
        text: 'Pada telefon, buka Live Pace Speed Calculator dalam aplikasi Connect IQ dan ketik <b>Tetapan</b>. Pilih bilangan sasaran yang anda mahu, sehingga 5, kemudian isikan jarak setiap satu dalam meter, dan masanya dalam jam, minit dan saat.',
        note: 'Dua sasaran boleh mempunyai jarak yang sama: satu masa yang anda yakin boleh capai, dan satu lagi yang anda impikan. Di situ juga anda boleh bertukar daripada pace kepada kelajuan.',
        alt: 'Tetapan pada telefon: 3 sasaran, iaitu 5000 meter dalam 26 minit, 10000 meter dalam 52 minit dan 10000 meter dalam 50 minit.'
      },
      add: {
        title: 'Berikan Live Pace Speed Calculator skrinnya sendiri',
        text: 'Pada jam tangan, pilih aktiviti yang anda mahu, contohnya larian (Run), dan tambah skrin data khas untuk Live Pace Speed Calculator dengan satu medan sahaja:',
        note: 'Ulangi langkah ini bagi setiap aktiviti yang anda mahu gunakan dengan Live Pace Speed Calculator. Nama menu di sini dalam bahasa Inggeris dan berbeza sedikit mengikut jam tangan. Pada Instinct 2, pilih susun atur dengan dua medan.',
        alt: 'Menu jam tangan satu demi satu, hingga ke Live Pace Speed Calculator.'
      },
      go: {
        title: 'Mula',
        text: 'Mulakan aktiviti anda, tatal ke skrin Live Pace Speed Calculator dan ikut pace bagi sasaran yang anda kejar.',
        alt: 'Jam tangan menatal dari skrin data lain ke skrin Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Maksud setiap nombor',
      alt: 'Skrin Live Pace Speed Calculator di km 7 dalam contoh.',
      dist: ['Jarak', 'Jarak yang telah anda lalui.'],
      own: ['Pace anda', 'Bersilih ganti antara purata anda ({avg}) dengan pace semasa ({now}). Merah apabila anda lebih perlahan daripada purata.'],
      reached: ['Sasaran yang sudah dicapai', 'Warnanya bertukar hijau dan memaparkan masa anda.'],
      enough: ['Sasaran berwarna putih', 'Pace yang diperlukan dari sini. Putih bermaksud anda sudah cukup laju sekarang. Baris di atasnya memaparkan jarak dan masa sasaran itu secara bersilih ganti.'],
      faster: ['Sasaran berwarna merah', 'Anda perlu lebih laju daripada sekarang. Jika masanya tamat sebelum anda sampai, warnanya kekal merah dan skrin menunjukkan sejauh mana anda sampai.'],
      time: ['Masa', 'Masa anda setakat ini.']
    }
  },
  'football-matches': {
    title: 'Bagaimanakah cara menggunakan muka jam Football Matches?',
    intro: 'Pilih pasukan anda sekali sahaja, dan jam tangan memaparkan perlawanan seterusnya, keputusan langsung dan penjaring gol.',
    also: 'Ikuti kelab dan pasukan kebangsaan, sehingga 200 pasukan.',
    race: {
      label: 'Contoh: hari perlawanan',
      alt: 'Jam tangan dengan muka jam Football Matches pada pukul 17:40: Harbor 2–1 Oakvale, sedang berlangsung, minit ke-86, gol terakhir oleh Costa.',
      slider: 'Masa',
      says: [
        'Sebelum perlawanan, anda melihat siapa yang bermain seterusnya, dan bila.',
        'Setengah jam sebelumnya, kiraan detik bermula.',
        'Sepak mula. Anda melihat minit, keputusan dan penjaring gol.',
        'Separuh masa.',
        'Separuh masa kedua. Keputusan dikemas kini kira-kira setiap 5 minit.',
        'Perlawanan tamat, dan keputusan akhir kekal selama kira-kira setengah jam.',
        'Kemudian muncul perlawanan anda yang seterusnya, dengan keputusan terakhir di atasnya.'
      ]
    },
    steps: {
      title: 'Sedia dalam 4 langkah',
      install: {
        title: 'Pasang',
        text: 'Kedua-dua butang membuka kedai Connect IQ dan memberikan muka jam yang sama. Versi percubaan percuma tersedia untuk lebih sedikit jam tangan, jadi jika jam tangan anda tiada di situ, gunakan butang yang satu lagi. Selepas itu, tunggu jam tangan selesai disegerakkan.',
        then: 'Jika muka jam itu belum ada pada skrin, pilih pada jam tangan:',
        alt: 'Muka jam dipasang pada telefon. Kemudian jam tangan disegerakkan, dan muka jam itu ada di situ.'
      },
      code: {
        title: 'Dapatkan kod anda',
        text: 'Pada kali pertama, jam tangan memaparkan kod dengan 5 aksara. Pastikan telefon berada berdekatan, bersambung dengan jam tangan dan Internet. Ini mungkin mengambil masa beberapa minit.',
        alt: 'Jam tangan menunggu kod, kemudian memaparkannya: ZA8MG.'
      },
      teams: {
        title: 'Pilih pasukan anda',
        text: 'Pada telefon atau komputer, buka {page}, masukkan kod itu dan tandakan pasukan yang anda ikuti. Jika dua pasukan bermain serentak, jam tangan memaparkan yang lebih tinggi dalam senarai anda, jadi susun mengikut kesukaan anda.',
        note: 'Mahu menukar pasukan kemudian? Buka halaman yang sama dan masukkan kod yang sama. Jika anda terlupa kodnya, lihat dalam tetapan aplikasi.',
        alt: 'Pada halaman, kod dimasukkan, dua pasukan ditandakan dan disusun, kemudian selesai.'
      },
      go: {
        title: 'Selesai',
        text: 'Dalam beberapa minit, jam tangan memaparkan perlawanan seterusnya. Pada hari perlawanan, paparannya berubah sendiri, jadi tiada apa-apa yang perlu dibuka atau dimulakan.',
        note: 'Maklumatnya datang melalui telefon, jadi pastikan telefon berada berdekatan dan dalam talian.',
        alt: 'Kod pada jam tangan bertukar menjadi perlawanan seterusnya: Harbor menentang Oakvale, hari ini pada pukul 16:00.'
      }
    },
    parts: {
      title: 'Apa yang ada pada skrin',
      alt: 'Jam tangan dengan muka jam Football Matches semasa perlawanan, dengan semua yang dipaparkannya.',
      date: ['Tarikh dan waktu', 'Anda boleh menambah saat dalam tetapan.'],
      data: ['Dua nombor anda', 'Kadar denyutan jantung dan bateri, sehingga anda memilih yang lain dalam tetapan.'],
      tag: ['Apa yang sedang berlaku', '{live} semasa perlawanan berlangsung. Setengah jam sebelumnya, {soon} dipaparkan.'],
      minute: ['Minit', 'Sudah minit ke berapa, atau berapa lama lagi sebelum sepak mula. Kosong apabila tiada minit rasmi, contohnya semasa rehat separuh masa.'],
      state: ['Pertandingan', 'Juga pusingan perlawanan itu. Sebelum perlawanan, waktu sepak mula dipaparkan, dan selepasnya, {end}.'],
      score: ['Keputusan', 'Pasukan tuan rumah berada di kiri.'],
      goal: ['Gol terakhir', 'Siapa yang menjaringkannya, dan bila, jika maklumat itu ada.']
    }
  },
  'route-silhouette': {
    title: 'Bagaimanakah cara menggunakan Route Silhouette?',
    intro: 'Pergi berlari, berbasikal atau mendaki, dan lukisan laluan anda muncul pada muka jam, bersama jarak, pace dan masanya. Datanya datang sendiri daripada Strava.',
    also: 'Ada dua versi, percuma dan Premium. Cara menyediakannya sama, jadi jawapan ini sesuai untuk kedua-duanya.',
    race: {
      label: 'Contoh: daripada aktiviti anda ke muka jam',
      alt: 'Jam tangan dengan Route Silhouette: lukisan laluan berwarna merah, 8.20 km, pace 5:30 dan masa 45.06.',
      slider: 'Contoh',
      says: [
        'Keluar seperti biasa dan rakam aktiviti anda.',
        'Simpan, dan aktiviti itu masuk ke Strava.',
        'Jam tangan mencarinya sendiri. Biasanya beberapa minit, paling lama satu jam.',
        'Inilah dia: laluan anda, bersama jarak, pace dan masanya.'
      ]
    },
    versions: {
      title: 'Percuma atau Premium?',
      free: ['Versi percuma', [
        'Laluan anda, bersama jarak, pace atau kelajuan, dan masanya.',
        'Satu susun atur, dan anda memilih warnanya.'
      ]],
      premium: ['Premium', [
        'Tiga susun atur, dengan atau tanpa gambar latar.',
        'Lebih banyak yang boleh dipaparkan: kadar denyutan jantung, bateri, langkah, air pasang surut yang seterusnya dan nombor lain tentang hari anda.',
        'Anda memilih aktiviti yang kekal pada skrin, dan apa yang dipaparkan tentangnya.'
      ]],
      note: 'Kedua-duanya aplikasi yang berasingan. Jika anda bertukar daripada satu kepada yang lain, dapatkan kod dan sambungkan Strava semula dalam aplikasi yang baharu.'
    },
    steps: {
      title: 'Sedia dalam 4 langkah',
      install: {
        title: 'Pasang',
        text: 'Butang pertama ialah versi percuma. Dua yang lain memberikan Premium yang sama. Jika jam tangan anda tiada pada butang dengan percubaan percuma, gunakan butang yang terakhir. Selepas itu, tunggu jam tangan selesai disegerakkan.',
        then: 'Jika muka jam itu belum ada pada skrin, pilih pada jam tangan:',
        free: 'Versi percuma.',
        trial: 'Premium. Percuma selama {h} jam. Selepas itu, terpulang kepada anda.',
        buy: 'Premium. Melalui pembayaran rasmi Garmin.',
        alt: 'Muka jam dipasang pada telefon. Kemudian jam tangan disegerakkan, dan muka jam itu ada di situ.'
      },
      code: {
        title: 'Dapatkan kod anda',
        text: 'Pada kali pertama, jam tangan meminta kod dan memaparkannya dalam masa 5 minit. Kod itu ada 4 aksara. Pastikan telefon berada berdekatan dan dalam talian.',
        note: 'Setiap kod sah selama satu jam. Selepas itu, jam tangan memaparkan kod baharu, jadi sentiasa gunakan kod yang ada pada skrin.',
        alt: 'Jam tangan menunggu kod, kemudian memaparkannya: K7P2.'
      },
      strava: {
        title: 'Sambungkan Strava',
        text: 'Pada telefon atau komputer, buka {page}, masukkan kod itu dan ketik <b>Next</b>. Log masuk ke Strava, biarkan semua kotak bertanda dan berikan kebenaran. Selesai apabila anda melihat <b>Paired Successfully</b>.',
        note: 'Aktiviti anda perlu masuk ke Strava dengan sendirinya. Jika belum, sambungkan Strava dahulu dalam aplikasi Garmin Connect.',
        alt: 'Pada halaman, kod dimasukkan. Kemudian Strava meminta kebenaran, dan jam tangan pun bersambung.'
      },
      go: {
        title: 'Tunggu laluan anda',
        text: 'Aktiviti terakhir dengan GPS muncul dalam kira-kira 10 minit. Selepas itu, setiap aktiviti baharu masuk sendiri, biasanya dalam beberapa minit dan paling lama kira-kira satu jam.',
        alt: 'Muka jam yang masih tanpa data, kemudian dengan laluan, 8.20 km, pace 5:30 dan masa 45.06.'
      }
    },
    parts: {
      title: 'Apa yang ada pada skrin',
      alt: 'Jam tangan dengan versi percuma Route Silhouette, dengan semua yang dipaparkannya.',
      route: ['Laluan anda', 'Lukisan aktiviti terakhir anda yang mempunyai peta.'],
      dist: ['Jarak', 'Dalam kilometer atau batu.'],
      pace: ['Pace', 'Purata anda. Boleh juga ditukar kepada kelajuan.'],
      time: ['Masa', 'Berapa lama anda bergerak, dalam minit dan saat. Jika lebih daripada satu jam, paparannya seperti 1:00.40.'],
      clock: ['Waktu dan tarikh', 'Saat muncul apabila anda mengangkat pergelangan tangan.'],
      note: 'Ini versi percuma. Premium memaparkan perkara yang sama dan banyak lagi, dalam susun atur pilihan anda.'
    },
    trouble: {
      title: 'Jika laluan tidak muncul, atau terlalu lama',
      intro: 'Semak satu demi satu, bermula dengan yang paling mudah.',
      list: {
        map: ['Sudahkah aktiviti itu ada di Strava, lengkap dengan peta?', 'Jam tangan mengambilnya dari situ. Aktiviti tanpa peta, contohnya di atas treadmill, tiada laluan, jadi jam tangan mengekalkan aktiviti terakhir yang mempunyai laluan.'],
        phone: ['Adakah telefon anda berdekatan?', 'Jam tangan mencari laluan melalui telefon, dan hanya semasa Route Silhouette menjadi muka jam yang anda gunakan. Pastikan jam tangan bersambung dan telefon dalam talian.'],
        hour: ['Sudah satu jam?', 'Biasanya hanya beberapa minit, tetapi boleh juga selama itu.'],
        activity: ['Dalam Premium, adakah ia ditetapkan untuk mengikuti aktiviti terbaharu?', 'Dalam tetapan, <b>{activity}</b> mesti ditetapkan kepada <b>{latest}</b>. Jika tidak, skrin mengekalkan aktiviti yang anda pilih.'],
        code: ['Adakah terdapat kod dengan 4 aksara pada jam tangan?', 'Maksudnya Strava belum disambungkan. Buka {page}, masukkan kod yang ada pada skrin sekarang, dan biarkan semua kotak bertanda di Strava.'],
        stopped: ['Dulu berfungsi, kemudian berhenti?', 'Buka {page} dan ketik <b>Reconnect with Strava</b>. Anda tidak memerlukan kod untuk ini. Jika jam tangan memaparkan kod baharu, masukkan di situ.'],
        kzl: ['Adakah yang diminta itu kod daripada kzl.io?', 'Itu kod yang lain: tempoh percubaan percuma Premium anda sudah tamat. Lihat [cara menyelesaikan masalah pembelian atau percubaan](#purchase-and-trial).'],
        help: ['Masih belum muncul?', 'Tulis kepada saya. Buka halaman aplikasi itu di kedai Connect IQ, pilih pilihan untuk melaporkan masalah, dan nyatakan jam tangan yang anda pakai.']
      }
    }
  },
  'which-data-field': {
    title: 'Medan data yang mana patut saya gunakan?',
    has: 'Kegunaan setiap satu, sebelah-menyebelah',
    intro: 'Mulakan dengan apa yang anda ingin tahu semasa beraktiviti. Semuanya berfungsi dalam apa-apa aktiviti yang mengukur jarak, bukan larian sahaja.',
    free: 'Percuma',
    when: 'Gunakan apabila',
    how: 'Cara penggunaan',
    groups: {
      finish: 'Bila saya akan tamat?',
      pace: 'Sepantas mana saya perlu bergerak?',
      fans: 'Bolehkah orang lain mengikuti saya?'
    },
    apps: {
      'live-time-predictor': ['Masa tamat anda untuk sehingga 5 jarak serentak, jika pace purata dikekalkan.', 'anda tiada sasaran masa, dan hanya ingin tahu keputusan yang boleh dicapai dengan pace hari ini.'],
      'live-predictor-premium': ['Sama, ditambah sejauh mana anda sampai dalam sesuatu tempoh. Boleh juga memaparkan kelajuan dan pace semasa.', 'sasaran anda ialah masa, contohnya ujian larian 12 minit atau berbasikal selama sejam, atau anda mahukan pilihan tambahan itu.'],
      pacer: ['Satu jarak dan satu masa sasaran. Menunjukkan pace yang diperlukan dari sini, dan sejauh mana anda di hadapan atau ketinggalan.', 'anda ada satu sasaran: tamat dalam masa tertentu.'],
      'split-pacer-pro': ['Satu sasaran untuk penamat dan sehingga 4 sasaran antara di sepanjang laluan, setiap satu dengan masa atau pace sendiri.', 'pace anda berubah di sepanjang laluan, contohnya kerana banyak bukit, atau anda ada rancangan untuk setiap bahagian.'],
      'live-pace-speed-calculator': ['Sehingga 5 sasaran sebelah-menyebelah, dengan pace yang diperlukan oleh setiap satu. Sekali pandang, anda tahu sasaran yang boleh dicapai dengan kelajuan sekarang.', 'anda ada lebih daripada satu sasaran, contohnya masa yang selamat dan masa impian.'],
      tracker: ['Halaman tempat sesiapa sahaja yang mempunyai kod anda boleh melihat jarak, masa dan pace anda, setiap 5 minit.', 'keluarga dan rakan mahu mengikuti aktiviti anda dari jauh.']
    },
    notes: { finish: 'Live Predictor Premium boleh melakukan semua yang dilakukan oleh Live Time Predictor, jadi anda hanya memerlukan salah satu.' }
  },
  settings: {
    title: 'Fungsi setiap tetapan',
    intro: 'Pada telefon, buka {name} dalam aplikasi Connect IQ dan ketik <b>Tetapan</b>. Di bawah ini, susunannya sama seperti dalam aplikasi, berserta nilai asalnya. Perubahan berkuat kuasa apabila anda membuka aktiviti yang seterusnya pada jam tangan.',
    faceIntro: 'Pada telefon, buka {name} dalam aplikasi Connect IQ dan ketik <b>Tetapan</b>. Pada kebanyakan jam tangan, anda juga boleh mengubahnya terus di situ: tekan lama MENU, pilih <b>{face}</b>, tekan START dan kemudian <b>{customize}</b>. Di bawah ini, susunannya sama seperti dalam aplikasi, berserta nilai asalnya.',
    on: 'Hidup',
    off: 'Mati',
    upTo: { 3: 'Sama untuk nombor 2 dan 3.', 4: 'Sama untuk nombor 2, 3 dan 4.', 5: 'Sama untuk nombor 2, 3, 4 dan 5.' },
    drink: 'Minum',
    same: {
      unit: 'Cara jam tangan menunjukkan sepantas mana anda bergerak.',
      invert: 'Hitam di atas putih, bukan putih di atas hitam.',
      heart: 'Lengkok berwarna di sekeliling skrin, dengan kadar denyutan jantung anda dan zonnya. Hanya ada pada skrin bulat berwarna.',
      window: 'Pace semasa ialah purata beberapa saat yang terakhir, dan di sini anda tentukan berapa saat. Lebih banyak saat, lebih stabil nombornya. Lebih sedikit, lebih cepat ia berubah.',
      rotate: 'Untuk keadaan apabila sasaran anda lebih banyak daripada yang muat pada skrin. Apabila semua yang kelihatan sudah selesai, yang pertama memberi tempat kepada sasaran seterusnya dalam senarai.',
      count: 'Berapa banyak yang dipaparkan serentak. Lebih sedikit, lebih besar nombornya.',
      alert: 'Jam tangan bergetar dan memaparkan mesej secara berkala, contohnya untuk mengingatkan anda supaya minum. Paling banyak 3.',
      message: 'Teks peringatan. Ia muncul di sebelah perkataan {time}, jadi tulis yang pendek.',
      each: 'Sama ada nombor yang seterusnya dikira dalam minit atau meter.',
      every: 'Sekerap mana peringatan muncul lagi. Dalam minit, 15 bermaksud setiap 15 minit. Dalam meter, 5000 bermaksud setiap 5 km.',
      lasts: 'Berapa saat mesej itu kekal pada skrin.'
    },
    pacer: {
      distance: 'Sejauh mana anda akan pergi, dalam meter. 10 km ialah 10000.',
      time: 'Masa sasaran anda. Untuk 50 minit, isikan 0, 50 dan 0.',
      swap: 'Pace purata dan pace semasa bersilih ganti pada skrin. Di sini anda tentukan berapa saat bagi setiap satu.',
      summary: 'Apabila anda menyimpan aktiviti, Garmin Connect turut menyimpan sasaran, masa tamat dan pace purata anda.',
      laps: 'Untuk keadaan apabila jam tangan dan papan tanda jarak di laluan tidak sepadan. Tekan butang Lap semasa melepasi papan tanda, dan jarak anda naik ke pusingan penuh yang seterusnya. Matikan pusingan automatik dalam aktiviti, kerana ia juga memberi kesan yang sama.',
      near: 'Jika ini juga hidup, butang Lap membawa anda ke pusingan penuh yang terdekat, naik atau turun. Berguna jika jam tangan sampai lebih awal daripada papan tanda.',
      lap: 'Jarak antara satu papan tanda dengan yang seterusnya. 1000 bermaksud satu papan tanda setiap kilometer.',
      countdown: 'Memaparkan baki masa sehingga masa sasaran anda, bukan baki jarak.',
      note: 'Sesetengah jam tangan ada lebih sedikit tetapan. Yang paling lama hanya ada jarak dan masa.'
    },
    'split-pacer-pro': {
      distance: 'Sejauh mana anda akan pergi, dalam meter. 10 km ialah 10000.',
      usePace: 'Cara anda menetapkan sasaran akhir. Jika mati, masa di bawah digunakan. Jika hidup, pace digunakan.',
      time: 'Masa sasaran anda, jika anda menggunakan masa. Untuk 50 minit, isikan 0, 50 dan 0.',
      pace: 'Pace purata anda setiap kilometer dari mula hingga tamat, jika anda menggunakan pace.',
      count: 'Berapa banyak sasaran antara yang anda mahu sebelum penamat. Dengan 0, hanya ada penamat. Pada sesetengah jam tangan, paling banyak 2.',
      split: 'Jarak sasaran antara ini dari garisan mula, dalam meter. Isikan yang paling dekat dahulu.',
      splitUsePace: 'Cara anda menetapkan sasaran antara ini. Jika mati, masa digunakan. Jika hidup, pace digunakan.',
      splitGoal: 'Bila anda mahu sampai di situ, sentiasa dikira dari garisan mula: masa atau pace purata. Hanya yang anda pilih di atas digunakan.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect mendapat graf setiap anggaran, dari awal hingga akhir. Hidupkan ini untuk menyimpan hanya masa akhir.',
      distance: 'Jarak yang anda ingin tahu masa tamatnya, dalam meter. 10 km ialah 10000. Tidak menggunakan kelima-limanya? Biarkan sahaja yang lain.',
      rotate: 'Untuk keadaan apabila jarak anda lebih banyak daripada yang muat pada skrin. Apabila semua yang kelihatan sudah selesai, yang pertama memberi tempat kepada jarak seterusnya dalam senarai.'
    },
    tracker: {
      id: 'Kod yang anda kongsi, sama seperti yang ada pada jam tangan. Jika tertulis <b>undefined</b>, buka dahulu aktiviti dengan Tracker sekali, kemudian kembali ke sini.',
      newId: 'Aktiviti yang seterusnya mendapat Track ID baharu. Selepas itu pilihan ini mati sendiri, jadi Track ID baharu itu kekal.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect mendapat graf setiap anggaran, dari awal hingga akhir. Hidupkan ini untuk menyimpan hanya keputusan akhir.',
      useTime: 'Jenis sasaran ini. Jika mati, ia jarak, dan anda melihat bila anda akan sampai. Jika hidup, ia masa, dan anda melihat sejauh mana anda akan sampai.',
      distance: 'Sasaran itu, jika ia jarak. Diisi dalam meter, jadi 10 km ialah 10000.',
      time: 'Sasaran itu, jika ia masa. Untuk setengah jam, isikan 0, 30 dan 0.',
      window: 'Pace semasa ialah purata beberapa saat yang terakhir, dan di sini anda tentukan berapa saat. Inilah yang menjadikan pace anda hijau atau merah. Lebih banyak saat, lebih stabil nombornya. Lebih sedikit, lebih cepat ia berubah.',
      after: 'Berapa saat berlalu sebelum graf dalam Garmin Connect bermula. Nilai asalnya 10 atau 60, bergantung pada butang kedai yang anda gunakan.',
      mode: 'Apa yang dipaparkan sebagai pace anda: purata ({avg}), pace semasa ({now}), atau kedua-duanya bersilih ganti.',
      swap: 'Jika kedua-duanya bersilih ganti, berapa saat setiap satu dipaparkan.',
      noTotal: 'Garmin Connect juga mendapat graf yang menggabungkan masa dan jarak anda. Hidupkan ini jika anda tidak mahukannya.',
      nothing: 'Tiada apa-apa yang dihantar ke Garmin Connect. Pada jam tangan, semuanya kekal sama.',
      note: 'Sesetengah jam tangan ada lebih sedikit tetapan: paling banyak 3 sasaran, dan tanpa peringatan.'
    },
    'football-matches': {
      code: 'Kod yang dipaparkan oleh jam tangan pada kali pertama. Dengan kod ini, anda boleh menukar pasukan pada bila-bila masa di {page}. Kod itu sendiri tidak boleh diubah.',
      competition: 'Nama liga atau piala, pada perlawanan seterusnya dan yang sedang berlangsung.',
      venue: 'Stadium perlawanan seterusnya, jika sudah diketahui.',
      kickoff: 'Bila perlawanan anda yang seterusnya bermula.',
      teams: 'Nama penuh pasukan. Matikan untuk memaparkan singkatan tiga huruf.',
      seconds: 'Memaparkan saat di sebelah waktu, selagi anda melihat skrin.',
      format: 'Mengikut apa yang digunakan oleh jam tangan, atau sentiasa format 24 jam, atau sentiasa AM dan PM.',
      previous: 'Keputusan terakhir kekal pada skrin, di atas perlawanan seterusnya.',
      sides: 'Dua nombor di bawah tarikh. Pilih langkah, kalori, cuaca, air pasang surut yang seterusnya dan banyak lagi. Senarainya bergantung pada apa yang boleh diukur oleh jam tangan anda.',
      note: 'Skrin kecil mempunyai ruang yang terhad, jadi pada sesetengah jam tangan tiada nama penuh pasukan atau perlawanan sebelumnya.'
    },
    'route-silhouette': {
      title: 'Fungsi setiap tetapan dalam versi percuma',
      premium: 'Tiada apa-apa yang perlu ditetapkan di sini. Ini alamat versi Premium di kedai.',
      seconds: 'Memaparkan saat di sebelah waktu, selagi anda melihat skrin.',
      background: 'Warna latar belakang.',
      numbers: 'Warna waktu, tarikh dan nombor.',
      route: 'Warna lukisan laluan.',
      units: 'Sama ada jarak, pace dan kelajuan dipaparkan dalam kilometer atau batu.',
      show: 'Yang mana satu dipaparkan di sebelah masa aktiviti anda.'
    },
    'premium-route-silhouette': {
      title: 'Fungsi setiap tetapan dalam Premium',
      layout: 'Susunan skrin.',
      activity: 'Aktiviti yang dipaparkan. Ikut yang terbaharu, kekalkan yang sekarang, atau paparkan yang anda pilih melalui pautan.',
      link: 'Alamat aktiviti yang anda pilih, untuk pilihan di atas. Tampalkan pautan salah satu aktiviti Strava anda sendiri. Ini hanya boleh dibuat pada telefon.',
      fields: 'Apa yang dipaparkan oleh setiap nombor di sebelah laluan. Boleh jadi tentang aktiviti, seperti jarak, pace dan masa, atau tentang hari anda, seperti langkah, kadar denyutan jantung dan air pasang surut yang seterusnya.',
      bottom: 'Tiga nombor di bahagian bawah, daripada senarai yang sama. Pilih <b>{none}</b> untuk membiarkannya kosong.',
      separators: 'Garisan halus di antara bahagian skrin.',
      show: 'Yang mana satu dipaparkan di setiap tempat yang tertulis <b>{paceSpeed}</b>.',
      seconds: 'Memaparkan saat di sebelah waktu, selagi anda melihat skrin.',
      always: 'Apa yang kekal apabila skrin menjadi malap, pada jam tangan dengan skrin yang sentiasa hidup. Waktu sentiasa ada.',
      route: 'Warna lukisan laluan.',
      numbers: 'Warna waktu dan nombor.',
      labels: 'Warna perkataan kecil, seperti {body}, dan unitnya.',
      accent: 'Warna perincian, seperti tarikh.',
      low: 'Untuk jam tangan tanpa skrin AMOLED. Semasa anda tidak melihatnya, kekalkan seluruh muka jam, atau hanya laluan dan waktu.',
      background: 'Gambar latar belakang. Yang namanya bermula dengan Auto bertukar antara siang dengan malam mengikut matahari.',
      note: 'Sesetengah jam tangan ada lebih sedikit tetapan. Gambar latar, contohnya, memerlukan jam tangan dengan memori yang lebih besar.'
    },
    'live-pace-speed-calculator': {
      count: 'Berapa banyak sasaran yang dipaparkan serentak. Lebih sedikit, lebih besar nombornya. Nilai asalnya 3 atau 5, bergantung pada butang kedai yang anda gunakan.',
      goal: 'Setiap sasaran terdiri daripada jarak, dalam meter, dan masa yang anda mahu capai.',
      rotate: 'Untuk keadaan apabila sasaran anda lebih banyak daripada yang muat pada skrin. Apabila semua yang kelihatan sudah berakhir, yang pertama memberi tempat kepada sasaran seterusnya dalam senarai.',
      window: 'Pace semasa ialah purata beberapa saat yang terakhir, dan di sini anda tentukan berapa saat. Inilah yang menjadikan sasaran putih atau merah. Lebih banyak saat, lebih stabil nombornya. Lebih sedikit, lebih cepat ia berubah.',
      swap: 'Berapa saat setiap satu dipaparkan apabila dua perkara bersilih ganti: pace purata dan pace semasa, atau jarak dan masa sesuatu sasaran.'
    }
  }
};
