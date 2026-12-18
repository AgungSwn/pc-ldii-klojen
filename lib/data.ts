export type Berita = {
  slug: string;
  judul: string;
  ringkasan: string;
  kategori: string;
  tanggal: string;
  penulis: string;
  tema: number; // indeks warna sampul
  isi?: string;
  gambar?: string | null; // URL gambar sampul (opsional)
  tanggalIso?: string;
};

export type Agenda = { id?: number; tgl: string; bln: string; judul: string; tempat: string; jam: string };
export type Galeri = { id: number; judul: string; gambar: string };
export type Pengaturan = {
  alamat: string;
  telepon: string;
  email: string;
  whatsapp: string;
  instagram: string;
  youtube: string;
  facebook: string;
  tiktok: string;
  video_url: string;
  video_judul: string;
};

export const SITE = {
  nama: "PC LDII Klojen",
  judul: "PC LDII Klojen Kota Malang",
  kepanjangan: "Pimpinan Cabang Lembaga Dakwah Islam Indonesia Kecamatan Klojen",
  alamat: "Kecamatan Klojen, Kota Malang, Jawa Timur",
  telepon: "(0341) 000-000",
  email: "sekretariat@ldiiklojen.or.id",
};

/** Nilai awal data kontak & sosial media (bisa diubah di /admin/pengaturan) */
export const PENGATURAN_AWAL: Pengaturan = {
  alamat: SITE.alamat,
  telepon: SITE.telepon,
  email: SITE.email,
  whatsapp: "",
  instagram: "",
  youtube: "",
  facebook: "",
  tiktok: "",
  video_url: "",
  video_judul: "Dokumentasi Pengajian Akbar PC LDII Klojen 2026",
};

export const MENU = [
  { label: "Beranda", href: "/" },
  {
    label: "Organisasi",
    href: "#",
    anak: [
      { label: "Tentang PC LDII Klojen", href: "/#tentang" },
      { label: "Visi & Misi", href: "/#tentang" },
      { label: "Susunan Pengurus", href: "/pengurus" },
      { label: "8 Pokok Pikiran LDII", href: "/#program" },
      { label: "PAC & Majelis Taklim", href: "#" },
      { label: "Kontak", href: "/#kontak" },
    ],
  },
  {
    label: "Rubrik",
    href: "#",
    anak: [
      { label: "Kegiatan", href: "/berita?kategori=Kegiatan" },
      { label: "Pendidikan", href: "/berita?kategori=Pendidikan" },
      { label: "Kesehatan", href: "/berita?kategori=Kesehatan" },
      { label: "Nasehat", href: "/berita?kategori=Nasehat" },
      { label: "Opini", href: "/berita?kategori=Opini" },
      { label: "Seputar LDII", href: "/berita?kategori=Seputar LDII" },
    ],
  },
  { label: "Al-Qur'an", href: "/quran" },
  { label: "Agenda", href: "/#agenda" },
  { label: "Galeri", href: "/#galeri" },
  {
    label: "Layanan",
    href: "#",
    anak: [
      { label: "Jadwal Salat", href: "/#jadwal" },
      { label: "Hitung Zakat", href: "#" },
      { label: "Kirim Berita", href: "#" },
    ],
  },
];

export const BERITA: Berita[] = [
  {
    slug: "ketua-dpd-ldii-kota-malang-bersama-walikota-wahyu-hidayat",
    judul: "Ketua DPD LDII Kota Malang Sugianto Hadi Bersama Walikota Wahyu Hidayat, Perkuat Sinergi Membangun Kota Malang",
    ringkasan:
      "Ketua DPD LDII Kota Malang, Sugianto Hadi, tampak akrab bersama Walikota Malang, Wahyu Hidayat, dalam sebuah acara. Kebersamaan ini menegaskan komitmen LDII untuk terus bersinergi dengan pemerintah daerah.",
    kategori: "Seputar LDII",
    tanggal: "17 Desember 2026",
    penulis: "Humas PC LDII Klojen",
    tema: 0,
    gambar: "/foto/ketua-dpd-walikota-malang.jpg",
    isi: `Ketua Dewan Pimpinan Daerah (DPD) Lembaga Dakwah Islam Indonesia (LDII) Kota Malang, Sugianto Hadi, tampak akrab bersama Walikota Malang, Wahyu Hidayat, dalam sebuah acara yang digelar di Kota Malang. Keduanya terlihat berbincang hangat dan berfoto bersama di sela-sela kegiatan yang juga dihadiri unsur TNI, tokoh masyarakat, serta berbagai elemen warga Kota Malang.

Mengenakan jas hijau khas LDII dan kopiah hitam, Sugianto Hadi hadir mewakili keluarga besar LDII Kota Malang. Sementara itu, Walikota Wahyu Hidayat tampil dengan setelan jas gelap lengkap dengan lencana pemerintahan. Senyum lebar keduanya menggambarkan suasana kebersamaan yang cair dan penuh keakraban antara organisasi kemasyarakatan dan pemerintah daerah.

Kehadiran Ketua DPD LDII Kota Malang dalam acara tersebut bukan sekadar seremoni. Bagi LDII, menghadiri undangan dan kegiatan yang diselenggarakan pemerintah maupun unsur TNI-Polri merupakan wujud nyata komitmen organisasi untuk selalu hadir, mendukung, dan bersinergi dalam pembangunan daerah. LDII memandang bahwa kemajuan Kota Malang hanya dapat diwujudkan melalui kerja sama yang erat antara pemerintah, aparat, dan seluruh komponen masyarakat.

Sinergi tersebut sejalan dengan semangat LDII sebagai organisasi kemasyarakatan Islam yang berasaskan Pancasila. Selama ini LDII konsisten mendorong warganya untuk menjadi pribadi yang religius sekaligus nasionalis, taat beribadah, menjunjung tinggi akhlakul karimah, serta cinta tanah air. Nilai-nilai inilah yang terus ditanamkan melalui pengajian rutin, pembinaan generasi penerus, dan berbagai kegiatan sosial kemasyarakatan di seluruh wilayah Kota Malang.

Dalam berbagai kesempatan, LDII juga menegaskan dukungannya terhadap program-program Pemerintah Kota Malang. Dukungan itu diwujudkan melalui delapan bidang pengabdian LDII untuk bangsa, antara lain wawasan kebangsaan, dakwah dan keagamaan, pendidikan karakter, ekonomi syariah, kesehatan, lingkungan hidup, teknologi digital, serta ketahanan pangan dan energi. Program-program tersebut diharapkan dapat ikut berkontribusi dalam mewujudkan Kota Malang yang maju, religius, dan sejahtera.

Kebersamaan antara Ketua DPD LDII Kota Malang dan Walikota Malang ini juga disambut positif oleh jajaran Pimpinan Cabang (PC) LDII Kecamatan Klojen. Sebagai bagian dari keluarga besar LDII Kota Malang, PC LDII Klojen berkomitmen untuk meneruskan semangat sinergi tersebut hingga ke tingkat kecamatan dan kelurahan. Hubungan baik dengan pemerintah kecamatan, kelurahan, serta Forum Koordinasi Pimpinan Kecamatan (Forkopimcam) Klojen akan terus dijaga dan ditingkatkan.

Di tingkat akar rumput, warga LDII Klojen selama ini aktif terlibat dalam kegiatan kerja bakti, penghijauan, layanan kesehatan bagi lansia, hingga pelatihan UMKM. Seluruh kegiatan itu merupakan bentuk pengabdian nyata warga LDII kepada masyarakat sekaligus dukungan terhadap program pembangunan yang dicanangkan pemerintah daerah.

Selain itu, PC LDII Klojen juga terus memperkuat peran generasi muda. Melalui pembinaan remaja dan generasi penerus, para pemuda dibekali ilmu agama, pendidikan karakter, serta keterampilan yang dibutuhkan di era digital. Harapannya, mereka tumbuh menjadi generasi profesional religius yang siap berkontribusi bagi kemajuan Kota Malang di masa depan.

Momentum kebersamaan ini diharapkan menjadi penyemangat bagi seluruh pengurus dan warga LDII di Kota Malang, khususnya di Kecamatan Klojen, untuk terus berkiprah dan memberikan manfaat bagi lingkungan sekitar. Dengan semangat ukhuwah, kerukunan, dan gotong royong, LDII siap menjadi mitra strategis pemerintah dalam membangun Kota Malang yang aman, damai, dan bermartabat.

Semoga sinergi yang telah terjalin dengan baik antara LDII dan Pemerintah Kota Malang dapat terus terpelihara dan membawa keberkahan bagi seluruh warga Kota Malang. Aamiin.`,
  },
  {
    slug: "pengajian-akbar-akhir-tahun",
    judul: "Pengajian Akbar Akhir Tahun PC LDII Klojen Teguhkan Ukhuwah Warga Kota Malang",
    ringkasan:
      "Ratusan jamaah dari seluruh PAC se-Kecamatan Klojen hadir dalam pengajian akbar yang mengangkat tema penguatan karakter luhur generasi penerus.",
    kategori: "Kegiatan",
    tanggal: "16 Desember 2026",
    penulis: "Admin",
    tema: 0,
  },
  {
    slug: "generasi-profesional-religius",
    judul: "Membina Generasi Profesional Religius Melalui Pendidikan Karakter",
    ringkasan:
      "Program pembinaan remaja PC LDII Klojen fokus pada 29 karakter luhur: alim-faqih, berakhlakul karimah, dan mandiri.",
    kategori: "Pendidikan",
    tanggal: "14 Desember 2026",
    penulis: "Biro Pendidikan",
    tema: 1,
  },
  {
    slug: "kerja-bakti-lingkungan",
    judul: "Warga LDII Klojen Gelar Kerja Bakti dan Tanam Pohon di Bantaran Sungai Brantas",
    ringkasan:
      "Sebagai wujud kepedulian lingkungan, warga bersama pemerintah kelurahan melakukan penghijauan dan pembersihan sampah.",
    kategori: "Lingkungan",
    tanggal: "12 Desember 2026",
    penulis: "Admin",
    tema: 2,
  },
  {
    slug: "cek-kesehatan-gratis",
    judul: "Layanan Cek Kesehatan Gratis untuk Lansia di Masjid Wilayah Klojen",
    ringkasan:
      "Bekerja sama dengan tenaga medis warga LDII, pemeriksaan tensi, gula darah, dan konsultasi gizi digelar setiap bulan.",
    kategori: "Kesehatan",
    tanggal: "10 Desember 2026",
    penulis: "Biro Kesehatan",
    tema: 3,
  },
  {
    slug: "silaturahim-forkopimcam",
    judul: "Silaturahim PC LDII Klojen dengan Forkopimcam Bahas Kamtibmas Jelang Tahun Baru",
    ringkasan:
      "Pengurus PC LDII Klojen menyampaikan komitmen mendukung program pemerintah kecamatan dalam menjaga kerukunan.",
    kategori: "Organisasi",
    tanggal: "8 Desember 2026",
    penulis: "Humas",
    tema: 4,
  },
  {
    slug: "pelatihan-umkm-digital",
    judul: "Pelatihan UMKM Digital: Warga Belajar Pemasaran Online dan Pembukuan Sederhana",
    ringkasan:
      "Biro Ekonomi menggelar pelatihan agar pelaku usaha warga mampu bersaing di era digital dengan prinsip jujur dan amanah.",
    kategori: "Ekonomi",
    tanggal: "5 Desember 2026",
    penulis: "Biro Ekonomi",
    tema: 5,
  },
  {
    slug: "nasehat-amanah",
    judul: "Nasehat: Menjaga Amanah sebagai Pondasi Kehidupan Bermasyarakat",
    ringkasan:
      "Amanah bukan hanya soal titipan harta, tetapi juga waktu, jabatan, dan kepercayaan yang diberikan orang lain kepada kita.",
    kategori: "Nasehat",
    tanggal: "3 Desember 2026",
    penulis: "Dewan Penasehat",
    tema: 1,
  },
];

export const TERPOPULER = [
  "Jadwal Pengajian Rutin PAC se-Kecamatan Klojen Bulan Januari 2027",
  "Tips Menjaga Kesehatan Mental Remaja di Era Media Sosial",
  "Panduan Hitung Zakat Penghasilan Sesuai Nisab Terbaru",
  "Kisah Inspiratif Generus Klojen Juara Olimpiade Sains",
  "Lomba Cerdas Cermat Al-Qur'an Antar PAC Resmi Dibuka",
];

export const AGENDA: Agenda[] = [
  { tgl: "21", bln: "Des", judul: "Pengajian Gabungan PAC", tempat: "Masjid Baitul Makmur", jam: "19.30 WIB" },
  { tgl: "27", bln: "Des", judul: "Musyawarah Pengurus PC", tempat: "Sekretariat PC LDII Klojen", jam: "09.00 WIB" },
  { tgl: "03", bln: "Jan", judul: "Senam Sehat & Bazar UMKM", tempat: "Alun-Alun Merdeka Malang", jam: "06.00 WIB" },
  { tgl: "10", bln: "Jan", judul: "Pembinaan Remaja & Generus", tempat: "Gedung Serbaguna Klojen", jam: "13.00 WIB" },
];

export const PROGRAM = [
  { ikon: "kebangsaan", judul: "Wawasan Kebangsaan", isi: "Memperkokoh NKRI, Pancasila, dan cinta tanah air." },
  { ikon: "dakwah", judul: "Dakwah & Keagamaan", isi: "Pengajian rutin dan pembinaan akhlakul karimah." },
  { ikon: "pendidikan", judul: "Pendidikan Karakter", isi: "Membentuk generasi profesional religius." },
  { ikon: "ekonomi", judul: "Ekonomi Syariah", isi: "Pemberdayaan UMKM warga yang jujur dan amanah." },
  { ikon: "kesehatan", judul: "Kesehatan & Herbal", isi: "Layanan kesehatan dan gaya hidup sehat." },
  { ikon: "lingkungan", judul: "Lingkungan Hidup", isi: "Penghijauan dan kepedulian terhadap alam." },
  { ikon: "teknologi", judul: "Teknologi Digital", isi: "Literasi digital dan pemanfaatan IT." },
  { ikon: "energi", judul: "Ketahanan Pangan", isi: "Kemandirian pangan dan energi terbarukan." },
];

export const STATISTIK = [
  { angka: "12", label: "PAC / Kelurahan" },
  { angka: "25+", label: "Masjid & Musala" },
  { angka: "40+", label: "Majelis Taklim" },
  { angka: "3.000+", label: "Jamaah & Warga" },
];

export const PENGURUS = [
  { jabatan: "Ketua PC", nama: "Agung Setiawan" },
  { jabatan: "Wakil Ketua", nama: "Habib" },
  { jabatan: "Sekretaris", nama: "Sugeng Widiyanto" },
  { jabatan: "Wakil Sekretaris", nama: "Ardafa Rizqo Ubaidillah" },
  { jabatan: "Bendahara", nama: "Topan Hariyudi" },
  { jabatan: "Wakil Bendahara", nama: "Imam Dosoyono" },
];
