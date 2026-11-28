// ============================================================
// DATA IDENTITAS KELOMPOK
// Semua teks identitas website diatur dari file ini.
// Ubah isinya, simpan, dan seluruh halaman ikut berubah.
// ============================================================

export type StatusTahap = "selesai" | "berjalan" | "akan";

export const kelompok = {
  nama: "Jentara Sena",
  program: "PLK UNY Mengabdi",
  periode: "Semester Genap 2026/2027",
  universitas: "Universitas Negeri Yogyakarta",
  tagline: "Mengabdi dengan hati, berkarya dengan ide.",

  // Tampil di beranda (versi ringkas) dan di halaman Tentang (versi panjang)
  deskripsiSingkat:
    "Ruang kolaborasi dan pengabdian mahasiswa Universitas Negeri Yogyakarta yang mengedepankan kekuatan kebersamaan, kreativitas, dan inovasi untuk menghadirkan kontribusi nyata bagi masyarakat.",
  deskripsiPanjang:
    "Jentara Sena merupakan kelompok pengabdian mahasiswa Universitas Negeri Yogyakarta yang hadir melalui semangat kekuatan, kebersamaan, dan kolaborasi untuk memberikan kontribusi nyata bagi masyarakat. Berbekal ide, kreativitas, serta kolaborasi lintas disiplin, kami berupaya menghadirkan kegiatan yang bermanfaat, inovatif, dan berkelanjutan, sekaligus mendokumentasikan setiap proses pengabdian sebagai bentuk keterbukaan dan refleksi bersama.",

  makna: "Kekuatan dan kebersamaan.",
  // DRAF: sesuaikan dengan maksud pembuat logo
  maknaLogo:
    "Logo sementara menampilkan sosok-sosok yang bergandengan di antara matahari, rumah, dan sawah, melambangkan kebersamaan warga dan alam desa.",

  visi:
    "Menjadi kelompok pengabdian yang berdaya melalui kebersamaan, kreativitas, dan inovasi dalam menghadirkan kontribusi berkelanjutan bagi masyarakat.",

  misi: [
    {
      judul: "Membangun kolaborasi",
      isi: "Mengintegrasikan potensi, pengetahuan, dan keterampilan lintas disiplin ilmu dalam pelaksanaan kegiatan pengabdian.",
    },
    {
      judul: "Menghadirkan inovasi",
      isi: "Mengembangkan gagasan dan solusi kreatif yang relevan dengan kebutuhan, potensi, serta permasalahan masyarakat.",
    },
    {
      judul: "Menguatkan keberlanjutan",
      isi: "Merancang kegiatan yang tidak hanya memberi manfaat sesaat, tetapi juga dapat diteruskan dan dikembangkan oleh masyarakat.",
    },
    {
      judul: "Menghargai budaya dan potensi lokal",
      isi: "Mengintegrasikan nilai, kearifan lokal, serta karakteristik wilayah dalam setiap proses pengabdian.",
    },
    {
      judul: "Pengabdian yang transparan dan reflektif",
      isi: "Mendokumentasikan proses, capaian, evaluasi, dan pengelolaan kegiatan secara terbuka sebagai bentuk pertanggungjawaban dan pembelajaran bersama.",
    },
  ],

  tema: "Kolaborasi, Inovasi, dan Keberlanjutan dalam Pemberdayaan Masyarakat",

  // Target jam: pedoman PLK UNY menetapkan 272 jam untuk konversi KKN 6 SKS.
  // (Di draf awal tertulis 267 jam. Ubah angka ini jika ada ketentuan lain.)
  targetJam: 272,

  sistem: [
    { angka: "272", label: "Jam pengabdian", ket: "Target pemenuhan jam kegiatan" },
    { angka: "Weekend", label: "Waktu utama", ket: "Prioritas pelaksanaan kegiatan" },
    { angka: "Semester 6", label: "Berdampingan kuliah", ket: "Berjalan bersama perkuliahan" },
    { angka: "Fleksibel", label: "Waktu senggang", ket: "Menyesuaikan agenda kelompok dan warga" },
  ],

  // Isi dengan nama lokasi setelah ditentukan, contoh: "Padukuhan X, Kalurahan Y, Kapanewon Z, Kabupaten Bantul"
  lokasi: null as string | null,

  // Isi dengan username Instagram tanpa @ bila sudah ada, contoh: "jentarasena.mengabdi"
  instagram: "" as string,

  tahapan: [
    { judul: "Pembentukan kelompok", ket: "Menyusun anggota lintas program studi.", status: "selesai" as StatusTahap },
    { judul: "Penyusunan program kerja", ket: "Merancang proker utama dan proker prodi.", status: "berjalan" as StatusTahap },
    { judul: "Observasi dan penetapan lokasi", ket: "Mengenal wilayah, kebutuhan, dan mitra warga.", status: "berjalan" as StatusTahap },
    { judul: "Pendaftaran PLK dan perizinan", ket: "Registrasi di plk.uny.ac.id dan pengurusan izin.", status: "akan" as StatusTahap },
    { judul: "Pelaksanaan pengabdian", ket: "Kegiatan di lokasi pada akhir pekan.", status: "akan" as StatusTahap },
    { judul: "Pelaporan dan luaran", ket: "Laporan, logbook, dokumentasi, dan berita.", status: "akan" as StatusTahap },
  ],

  // Luaran wajib program UNY Mengabdi menurut Pedoman PLK UNY
  luaran: [
    "Laporan kegiatan",
    "Logbook aktivitas",
    "Video rekaman kegiatan",
    "Foto dokumentasi pendukung",
    "Draf berita (metode 5W1H)",
    "Sertifikat atau surat keterangan dari mitra",
    "Dokumen kerja sama (IA/MoA/MoU)",
  ],
};
