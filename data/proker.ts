// ============================================================
// DATA PROGRAM KERJA (hasil rapat 5)
// Dipakai sebagai cadangan kalau Spreadsheet tidak terbaca.
// Untuk mengubah proker, isi tab "Proker" di Spreadsheet.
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
  {
    "jenis": "Utama",
    "nama": "Kebun TOGA",
    "kategori": "Lingkungan",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Seluruh anggota",
    "sasaran": "Warga dan KWT",
    "deskripsi": "Menanam serai, jahe, kencur, dan sirih bersama warga, lengkap dengan papan nama dan khasiatnya. Perawatannya dijadwalkan bersama KWT. Tanaman ini mudah ditanam dan bisa dimanfaatkan sehari-hari."
  },
  {
    "jenis": "Utama",
    "nama": "Edukasi dan Bank Sampah",
    "kategori": "Lingkungan",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Seluruh anggota",
    "sasaran": "Warga",
    "deskripsi": "Sosialisasi pengelolaan sampah yang baik untuk mendukung bank sampah yang sudah ada di padukuhan."
  },
  {
    "jenis": "Utama",
    "nama": "Gantungan Kunci Tutup Botol",
    "kategori": "Lingkungan",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Seluruh anggota",
    "sasaran": "Warga dan anak-anak",
    "deskripsi": "Lanjutan edukasi sampah dengan prinsip 3R. Tutup botol bekas diolah menjadi gantungan kunci, contoh sederhana bahwa sampah plastik masih bernilai guna."
  },
  {
    "jenis": "Utama",
    "nama": "Bimbingan Belajar PAUD-SD",
    "kategori": "Pendidikan",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Seluruh anggota",
    "sasaran": "Anak PAUD, TK, dan SD",
    "deskripsi": "PAUD dan TK belajar membaca dan berhitung sederhana. Anak SD didampingi mengerjakan PR dan tugas sekolah."
  },
  {
    "jenis": "Utama",
    "nama": "Fashion Show Busana Jawa",
    "kategori": "Budaya",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Seluruh anggota",
    "sasaran": "Ibu-ibu dan anak-anak",
    "deskripsi": "Ibu-ibu dan anak-anak menampilkan busana Jawa sesuai gagrak Yogyakarta dan Surakarta, sebagai puncak dari sosialisasi busana Jawa."
  },
  {
    "jenis": "Utama",
    "nama": "Website Digitalisasi Desa",
    "kategori": "Teknologi",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Seluruh anggota",
    "sasaran": "Warga",
    "deskripsi": "Website ini: sarana informasi desa, peta, budaya, karya warga, dan alat bantu posyandu."
  },
  {
    "jenis": "Utama",
    "nama": "Kegiatan Ramadan",
    "kategori": "Keagamaan",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Seluruh anggota",
    "sasaran": "Anak-anak TPA",
    "deskripsi": "Mendampingi TPA, mewarnai, dan lomba selama bulan Ramadan, lalu hasil karya anak-anak dipamerkan."
  },
  {
    "jenis": "Utama",
    "nama": "Peta Desa dan Mitigasi Bencana",
    "kategori": "Pemetaan",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "David dan Rahma",
    "sasaran": "Warga",
    "deskripsi": "Peta batas dusun, RT, RW, dan fasilitas umum, atau peta mitigasi berisi titik kumpul, jalur evakuasi, dan lokasi aman. Jenis petanya menyesuaikan kebutuhan desa."
  },
  {
    "jenis": "Utama",
    "nama": "Sosialisasi Pranatacara",
    "kategori": "Budaya",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Dwi dan Estu",
    "sasaran": "Pemuda dan karang taruna",
    "deskripsi": "Mengenalkan tugas pranatacara, menyusun acara, berbahasa Jawa krama, berbicara di depan umum, dan praktik membawakan acara."
  },
  {
    "jenis": "Utama",
    "nama": "Peringatan Dini Banjir (EWS)",
    "kategori": "Teknologi",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Seluruh anggota",
    "sasaran": "Warga sekitar tanggul",
    "deskripsi": "Alat peringatan dini banjir di tanggul. Dikerjakan jika proposal yang diajukan disetujui."
  },
  {
    "jenis": "Prodi",
    "nama": "Sosialisasi Mitigasi Bencana",
    "kategori": "Pendidikan Geografi",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "David dan Rahma",
    "sasaran": "Warga",
    "deskripsi": "Mengenali jenis bencana seperti longsor dan banjir, penyebab dan risikonya, serta apa yang dilakukan sebelum, saat, dan setelah bencana."
  },
  {
    "jenis": "Prodi",
    "nama": "Sosialisasi Busana Jawa",
    "kategori": "Pendidikan Bahasa Daerah",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Dwi dan Estu",
    "sasaran": "Ibu-ibu",
    "deskripsi": "Pemaparan busana Jawa, dilanjutkan praktik mewiru jarik."
  },
  {
    "jenis": "Prodi",
    "nama": "Bimbingan Aksara Jawa",
    "kategori": "Pendidikan Bahasa Daerah",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Dwi dan Estu",
    "sasaran": "Anak SD",
    "deskripsi": "Mengajarkan aksara Jawa kepada anak-anak sekolah dasar supaya pengetahuannya tetap terjaga."
  },
  {
    "jenis": "Prodi",
    "nama": "Mural Desa",
    "kategori": "Pendidikan Seni Rupa",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Ummi dan Khansa",
    "sasaran": "Warga",
    "deskripsi": "Melukis dinding di lingkungan desa untuk memperindah desa dan menampilkan potensinya."
  },
  {
    "jenis": "Prodi",
    "nama": "Kreasi Daur Ulang dan Pilah Sampah",
    "kategori": "Pendidikan IPS",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Prisa dan Faradia",
    "sasaran": "Anak-anak",
    "deskripsi": "Mengajarkan perbedaan sampah organik dan anorganik, lalu membuat kreasi dari barang bekas."
  },
  {
    "jenis": "Prodi",
    "nama": "Timbangan Digital Posyandu",
    "kategori": "Pendidikan Teknik Elektronika",
    "status": "Perencanaan",
    "progres": 0,
    "pic": "Diaz dan Muzakki",
    "sasaran": "Kader posyandu dan balita",
    "deskripsi": "Timbangan berat badan dan pengukur tinggi yang datanya langsung masuk ke website, supaya kader mudah memantau tumbuh kembang anak."
  }
];
