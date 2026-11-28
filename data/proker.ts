// ============================================================
// DATA PROGRAM KERJA
// Sumber: notulensi rapat pembahasan tempat dan rancangan proker PLK.
// Semua masih berstatus rencana. Ubah status dan progres saat kegiatan berjalan.
// ============================================================

export type Status = "Perencanaan" | "Berjalan" | "Selesai";

export type Proker = {
  jenis: "Utama" | "Prodi";
  nama: string;
  kategori: string;
  status: Status;
  progres: number; // 0 sampai 100
  pic: string;
  sasaran: string;
  deskripsi: string;
};

export const proker: Proker[] = [
  // ---------- PROGRAM KERJA UTAMA ----------
  {
    jenis: "Utama",
    nama: "Kebun TOGA",
    kategori: "Lingkungan",
    status: "Perencanaan",
    progres: 0,
    pic: "Seluruh anggota",
    sasaran: "Warga (menyesuaikan hasil observasi)",
    deskripsi: "Pembuatan kebun tanaman obat keluarga (TOGA) sebagai sarana pemanfaatan lahan dan edukasi kesehatan warga.",
  },
  {
    jenis: "Utama",
    nama: "Edukasi dan Bank Sampah",
    kategori: "Lingkungan & Sosial",
    status: "Perencanaan",
    progres: 0,
    pic: "Seluruh anggota",
    sasaran: "Warga",
    deskripsi: "Edukasi pengelolaan sampah dan pendampingan bank sampah, menyesuaikan kondisi lokasi.",
  },
  {
    jenis: "Utama",
    nama: "Edukasi Sampah 3R",
    kategori: "Lingkungan & Edukasi",
    status: "Perencanaan",
    progres: 0,
    pic: "Seluruh anggota",
    sasaran: "Warga dan anak-anak",
    deskripsi: "Sosialisasi dan praktik 3R (reuse, reduce, recycle) untuk mengurangi sampah rumah tangga.",
  },
  {
    jenis: "Utama",
    nama: "Gotong Royong Bersih Lingkungan",
    kategori: "Bakti Sosial",
    status: "Perencanaan",
    progres: 0,
    pic: "Seluruh anggota",
    sasaran: "Warga dan karang taruna",
    deskripsi: "Kerja bakti membersihkan situs, mushola, dan fasilitas umum bersama karang taruna.",
  },
  {
    jenis: "Utama",
    nama: "Bimbingan Belajar PAUD-SD",
    kategori: "Pendidikan",
    status: "Perencanaan",
    progres: 0,
    pic: "Seluruh anggota",
    sasaran: "Anak-anak",
    deskripsi: "Pendampingan belajar yang menyenangkan bagi anak usia PAUD sampai SD.",
  },
  {
    jenis: "Utama",
    nama: "Pelatihan Busana Jawa",
    kategori: "Pendidikan & Budaya",
    status: "Perencanaan",
    progres: 0,
    pic: "Seluruh anggota",
    sasaran: "Ibu-ibu",
    deskripsi: "Pelatihan pemberdayaan busana Jawa untuk menguatkan keterampilan dan pelestarian budaya.",
  },
  {
    jenis: "Utama",
    nama: "Perbaikan Penerangan Jalan",
    kategori: "Sosial",
    status: "Perencanaan",
    progres: 0,
    pic: "Seluruh anggota",
    sasaran: "Warga",
    deskripsi: "Perbaikan lampu penerangan jalan yang rusak agar lingkungan lebih aman pada malam hari.",
  },

  // ---------- PROGRAM PRODI ----------
  {
    jenis: "Prodi",
    nama: "Kode QR untuk UMKM",
    kategori: "Teknik Elektronika",
    status: "Perencanaan",
    progres: 0,
    pic: "Diaz & Muzakki",
    sasaran: "Masyarakat desa dan pelaku UMKM",
    deskripsi: "Pembuatan sistem kode QR untuk membantu promosi dan informasi produk UMKM.",
  },
  {
    jenis: "Prodi",
    nama: "Jam Digital Pengingat Waktu Sholat",
    kategori: "Teknik Elektronika",
    status: "Perencanaan",
    progres: 0,
    pic: "Diaz & Muzakki",
    sasaran: "Masyarakat desa",
    deskripsi: "Pembuatan jam digital pengingat waktu sholat, menyesuaikan kebutuhan lokasi.",
  },
  {
    jenis: "Prodi",
    nama: "Timbangan Digital Posyandu",
    kategori: "Teknik Elektronika",
    status: "Perencanaan",
    progres: 0,
    pic: "Diaz & Muzakki",
    sasaran: "Posyandu (balita)",
    deskripsi: "Sistem timbangan digital untuk mengukur tinggi dan berat badan balita.",
  },
  {
    jenis: "Prodi",
    nama: "Mitigasi Sigap Api",
    kategori: "Pendidikan IPS",
    status: "Perencanaan",
    progres: 0,
    pic: "Prisa & Faradia",
    sasaran: "Masyarakat desa",
    deskripsi: "Sosialisasi kesiapsiagaan dan penanganan awal kebakaran.",
  },
  {
    jenis: "Prodi",
    nama: "IPS Eco Learning",
    kategori: "Pendidikan IPS",
    status: "Perencanaan",
    progres: 0,
    pic: "Prisa & Faradia",
    sasaran: "Anak-anak",
    deskripsi: "Pembelajaran IPS berbasis lingkungan yang dikemas menarik untuk anak-anak.",
  },
  {
    jenis: "Prodi",
    nama: "Workshop Kerajinan",
    kategori: "Pendidikan Seni Rupa",
    status: "Perencanaan",
    progres: 0,
    pic: "Ummi & Khansa",
    sasaran: "Anak-anak",
    deskripsi: "Workshop kerajinan yang menyesuaikan bahan dan potensi lokasi.",
  },
  {
    jenis: "Prodi",
    nama: "Film Edukasi Visual",
    kategori: "Pendidikan Seni Rupa",
    status: "Perencanaan",
    progres: 0,
    pic: "Ummi & Khansa",
    sasaran: "Anak-anak",
    deskripsi: "Edukasi visualisasi melalui film edukasi.",
  },
  {
    jenis: "Prodi",
    nama: "Fashion Show Busana Jawa",
    kategori: "Pendidikan Bahasa Daerah",
    status: "Perencanaan",
    progres: 0,
    pic: "Dwi",
    sasaran: "Ibu-ibu dan anak-anak (Hari Kartini)",
    deskripsi: "Penampilan busana Jawa sebagai penunjang program pelatihan busana.",
  },
  {
    jenis: "Prodi",
    nama: "Pranatacara dan Aksara Jawa",
    kategori: "Pendidikan Bahasa Daerah",
    status: "Perencanaan",
    progres: 0,
    pic: "Dwi",
    sasaran: "Karang taruna",
    deskripsi: "Sosialisasi pranatacara dan pengenalan aksara Jawa.",
  },
  {
    jenis: "Prodi",
    nama: "Pemetaan SIG Desa",
    kategori: "Pendidikan Geografi",
    status: "Perencanaan",
    progres: 0,
    pic: "Menunggu konfirmasi",
    sasaran: "Masyarakat desa",
    deskripsi: "Pemetaan sistem informasi geografis wilayah, menyesuaikan lokasi.",
  },
  {
    jenis: "Prodi",
    nama: "Mitigasi Bencana Longsor dan Banjir",
    kategori: "Pendidikan Geografi",
    status: "Perencanaan",
    progres: 0,
    pic: "Menunggu konfirmasi",
    sasaran: "Masyarakat desa",
    deskripsi: "Sosialisasi mitigasi bencana tanah longsor dan banjir.",
  },
  {
    jenis: "Prodi",
    nama: "Biopori dan Kompos",
    kategori: "Pendidikan Geografi",
    status: "Perencanaan",
    progres: 0,
    pic: "Menunggu konfirmasi",
    sasaran: "Ibu-ibu dan karang taruna",
    deskripsi: "Sosialisasi dan praktik biopori serta pengolahan kompos, menyesuaikan lokasi.",
  },
];
