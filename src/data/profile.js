/**
 * Sumber data tunggal untuk seluruh konten portofolio.
 * Edit file ini untuk memperbarui identitas, pengalaman, dan kontak.
 */
export const profile = {
  name: 'Deny Alamsyah',
  initials: 'DA',
  role: 'IT Staff & Web Developer',
  roles: ['IT Staff', 'Web Developer', 'E-Commerce Administrator'],
  tagline: 'Membangun web yang rapi, cepat, dan berkarakter.',
  location: 'Indonesia',
  availability: 'Tersedia untuk kolaborasi & peluang baru',

  // Foto profil aktif. BASE_URL menyesuaikan path saat deploy ke subfolder.
  // Set null untuk kembali memakai placeholder animasi.
  photo: `${import.meta.env.BASE_URL}profile.jpg`,

  contact: {
    email: 'dennyalamsyah80@gmail.com',
    phone: '0851-6196-4756',
    phoneHref: 'tel:+6285161964756',
    whatsapp: 'https://wa.me/6285161964756',
  },

  education: {
    degree: 'S1 Teknik Informatika',
    university: 'Universitas Budi Luhur',
    gpa: '3.05',
    scale: '4.00',
    note: 'Lulus tepat waktu',
  },

  stats: [
    { value: '3.05', label: 'IPK / 4.00', suffix: '' },
    { value: '4+', label: 'Tahun di e-commerce', suffix: '' },
    { value: '5', label: 'Tahun memimpin', suffix: '' },
  ],

  summary: [
    'Saya adalah lulusan Teknik Informatika yang bekerja di titik temu antara teknologi dan bisnis. Saya membantu tim menerjemahkan kebutuhan menjadi website dan sistem yang rapi, cepat, dan benar-benar terpakai.',
    'Perjalanan saya mencakup pengembangan website WordPress e-commerce, pengelolaan operasional online, hingga pengembangan CMS kustom. Sebelum menulis kode, saya terbiasa memetakan alur dan tampilan lewat Figma agar hasil akhirnya jelas sejak awal.',
  ],

  focus: [
    {
      title: 'Web & E-Commerce',
      description: 'Membangun dan mengelola website WordPress yang mendukung penjualan digital serta pengalaman pelanggan.',
    },
    {
      title: 'Desain & Kolaborasi',
      description: 'Memetakan alur, menyusun antarmuka di Figma, dan berkoordinasi dengan tim dari ide hingga implementasi.',
    },
  ],

  skills: {
    technical: [
      { name: 'Web Development', detail: 'Antarmuka responsif & terstruktur' },
      { name: 'WordPress', detail: 'Tema, konten, dan toko online' },
      { name: 'Figma', detail: 'Wireframe, UI design, prototype' },
      { name: 'Analisis Kebutuhan Aplikasi', detail: 'Memetakan masalah sebelum implementasi' },
      { name: 'Perancangan Jaringan Komputer', detail: 'Topologi dan infrastruktur dasar' },
    ],
    soft: ['Komunikasi', 'Kepemimpinan', 'Kerja Tim', 'Problem Solving', 'Manajemen Waktu', 'Adaptabilitas'],
  },

  projects: [
    {
      id: 'legalconnect',
      number: '01',
      title: 'LegalConnect',
      type: 'Platform Konsultasi Hukum',
      description:
        'Platform perantara yang menghubungkan customer dengan mitra konsultan hukum sesuai spesialisasi. Dilengkapi asisten AI untuk pemetaan awal kasus, pemilihan lawyer, penjadwalan konsultasi WIB, serta verifikasi pembayaran Midtrans.',
      image: `${import.meta.env.BASE_URL}projects/legalconnect.png`,
      imageAlt: 'Halaman beranda LegalConnect dengan pencarian layanan hukum dan ringkasan fitur konsultasi',
      tags: ['Legal Tech', 'AI Assistant', 'Midtrans', 'Web App'],
      link: 'https://legal-consulting-platform-61c5.vercel.app/',
    },
    {
      id: 'konfeksi-mandiri-jaya',
      number: '02',
      title: 'Konfeksi Mandiri Jaya',
      type: 'Panel Owner & Operasional',
      description:
        'Aplikasi manajemen operasional konfeksi: ringkasan pesanan aktif, piutang dan sisa DP, peringatan stok menipis, SPK produksi, serta laporan laba rugi dalam satu dashboard.',
      image: `${import.meta.env.BASE_URL}projects/konfeksi-mandiri-jaya.png`,
      imageAlt: 'Dashboard Konfeksi Mandiri Jaya menampilkan ringkasan pesanan, piutang, stok menipis, dan SPK produksi',
      tags: ['Dashboard', 'Manajemen Produksi', 'Inventory', 'Laporan Keuangan'],
      link: 'https://aplikasi-konfeksi.vercel.app/login',
    },
    {
      id: 'kaset-pita-666',
      number: '03',
      title: 'Kaset Pita 666',
      type: 'Toko Kaset Pita Analog',
      description:
        'Toko daring kaset pita analog Indonesia dan internasional dengan katalog rilisan baru, koleksi langka, editorial, dukungan multi-bahasa ID/EN, serta tampilan kaset 3D interaktif.',
      image: `${import.meta.env.BASE_URL}projects/kaset-pita-666.png`,
      imageAlt: 'Halaman beranda Kaset Pita 666 dengan hero Keep the Music Alive dan kaset 3D interaktif',
      tags: ['E-Commerce', '3D Interaktif', 'Katalog Musik', 'Multi-bahasa'],
      link: 'https://kaset-pita-666-ivory.vercel.app/',
    },
    {
      id: 'muhammad-marulli',
      number: '04',
      title: 'Muhammad Marulli',
      type: 'Portofolio Desain Grafis',
      description:
        'Website portofolio untuk desainer grafis yang menampilkan karya dari klien nyata — travel umrah, katering, apparel, biro jasa, hingga kanal berita — dengan navigasi karya, layanan, dan kontak.',
      image: `${import.meta.env.BASE_URL}projects/muhammad-marulli.png`,
      imageAlt: 'Halaman beranda portofolio Muhammad Marulli dengan tipografi besar, foto, dan navigasi karya',
      tags: ['Portofolio', 'Desain Grafis', 'Landing Page'],
      link: 'https://marullirulli17-beep.github.io/',
    },
    {
      id: '62sstore',
      number: '05',
      title: '62SSTORE',
      type: 'Toko Tactical E-Money Keychain',
      description:
        'Toko online keychain tactical dengan chip e-money tertanam (Mandiri e-Money & BCA Flazz). Menampilkan viewer 3D interaktif, katalog dan varian produk, keranjang, simulasi checkout, lacak pesanan, hingga panel admin dengan analitik penjualan.',
      image: `${import.meta.env.BASE_URL}projects/62sstore.webp`,
      imageAlt: 'Halaman beranda 62SSTORE dengan hero Cantol Tap Jalan dan viewer 3D keychain e-money',
      tags: ['E-Commerce', '3D Interaktif', 'Next.js', 'Three.js'],
      link: null,
    },
  ],

  experiences: [
    {
      id: 'sj-official',
      number: '01',
      company: 'SJ.OFFICIAL',
      // Letakkan logo di public/logos/sj-official.png (atau ubah path-nya di sini).
      logo: `${import.meta.env.BASE_URL}logos/sj-official.png`,
      logoFit: 'wide',
      logoInitials: 'SJ',
      role: 'Staff IT',
      period: 'Maret 2025 — April 2026',
      shortPeriod: '2025 — 2026',
      type: 'WordPress · E-Commerce',
      description:
        'Mengembangkan website WordPress e-commerce untuk meningkatkan penjualan digital dan pengalaman pelanggan.',
      highlights: [
        'Membangun dan memelihara website WordPress e-commerce',
        'Menyempurnakan pengalaman belanja bagi pelanggan',
        'Mendukung pertumbuhan kanal penjualan digital',
      ],
      tags: ['WordPress', 'E-Commerce', 'Web Development'],
      visual: 'commerce',
    },
    {
      id: 'bnn',
      number: '02',
      company: 'Badan Narkotika Nasional (BNN)',
      // Logo BNN versi background transparan di public/logos/bnn.png.
      logo: `${import.meta.env.BASE_URL}logos/bnn.png`,
      logoInitials: 'BNN',
      role: 'Magang Humas',
      period: 'November — Desember 2024',
      shortPeriod: 'Nov — Des 2024',
      type: 'CMS · Desain',
      description: 'Pengembangan CMS kustom dan pembuatan poster acara untuk kegiatan humas.',
      highlights: [
        'Mengembangkan CMS kustom sesuai kebutuhan internal',
        'Merancang poster acara untuk publikasi kegiatan',
        'Berkoordinasi dengan tim dalam proses produksi konten',
      ],
      tags: ['Custom CMS', 'Poster Design', 'Humas'],
      visual: 'cms',
    },
    {
      id: 'yudi-butcher',
      number: '03',
      company: 'Yudi Butcher E-Commerce',
      // Letakkan logo di public/logos/yudi-butcher.png (atau ubah path-nya di sini).
      logo: `${import.meta.env.BASE_URL}logos/yudi-butcher.png`,
      logoInitials: 'YB',
      role: 'Administrasi Online',
      period: 'Juni 2021 — Juni 2024',
      shortPeriod: '2021 — 2024',
      type: 'Operasional · Inventory',
      description: 'Pengelolaan pesanan harian, sistem inventory, dan laporan penjualan.',
      highlights: [
        'Mengelola pesanan harian secara online',
        'Memantau dan merapikan sistem inventory produk',
        'Menyusun laporan penjualan secara berkala',
      ],
      tags: ['E-Commerce Ops', 'Inventory', 'Reporting'],
      visual: 'operations',
    },
  ],

  leadership: {
    organization: 'Karang Taruna',
    role: 'Ketua',
    period: '2020 — 2025',
    description:
      'Memimpin organisasi kepemudaan, merancang program kerja, dan mengoordinasikan kegiatan sosial di lingkungan sekitar.',
    points: [
      'Memimpin dan menggerakkan tim organisasi kepemudaan',
      'Merancang serta mengevaluasi program kerja',
      'Mengoordinasikan kegiatan dan kolaborasi sosial',
    ],
    quote: 'Memimpin berarti membuat orang lain merasa diajak, bukan sekadar diperintah.',
  },

  navigation: [
    { label: 'Beranda', href: '#home' },
    { label: 'Tentang', href: '#about' },
    { label: 'Proyek', href: '#projects' },
    { label: 'Pengalaman', href: '#experience' },
    { label: 'Kepemimpinan', href: '#leadership' },
    { label: 'Kontak', href: '#contact' },
  ],
}

export default profile
