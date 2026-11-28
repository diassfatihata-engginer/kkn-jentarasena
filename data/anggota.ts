// ============================================================
// DATA ANGGOTA
// Foto disimpan di public/anggota/ (contoh: "/anggota/diaz.jpg").
// Kosongkan foto ("") bila belum ada, kartu akan menampilkan huruf awal.
// Jangan tampilkan NIM, nomor HP, atau alamat rumah.
// ============================================================

export type Anggota = {
  nama: string;
  prodi: string; // kosongkan ("") bila belum ada datanya
  fakultas: string;
  jabatan: string;
  foto: string;
};

export const anggota: Anggota[] = [
  {
    nama: "Muhammad Diaz Fatihata Ulinuha",
    prodi: "Pendidikan Teknik Elektronika",
    fakultas: "Fakultas Teknik",
    jabatan: "Ketua",
    foto: "/anggota/diaz.jpg",
  },
  {
    nama: "Muzakki Rizki Ardana",
    prodi: "Pendidikan Teknik Elektronika",
    fakultas: "Fakultas Teknik",
    jabatan: "Wakil Ketua",
    foto: "/anggota/muzakki.jpg",
  },
  {
    nama: "Faradia Nur Ramadhani",
    prodi: "Pendidikan IPS",
    fakultas: "FISHIPOL",
    jabatan: "Bendahara",
    foto: "/anggota/faradia.jpg",
  },
  {
    nama: "Dwi Nur Halimah",
    prodi: "Pendidikan Bahasa Daerah",
    fakultas: "FBSB",
    jabatan: "Humas",
    foto: "/anggota/dwi.jpg",
  },
  {
    nama: "Prisa Intan Nuraini",
    prodi: "Pendidikan IPS",
    fakultas: "FISHIPOL",
    jabatan: "Logistik",
    foto: "/anggota/prisa.jpg",
  },
  {
    nama: "Ummi Muslimah",
    prodi: "Pendidikan Seni Rupa",
    fakultas: "FBSB",
    jabatan: "PDD",
    foto: "/anggota/ummi.jpg",
  },
  {
    nama: "Khansa Zahira Fajri",
    prodi: "Pendidikan Seni Rupa",
    fakultas: "FBSB",
    jabatan: "PDD",
    foto: "/anggota/khansa.jpg",
  },
  {
    nama: "Estu Aditya Pratama",
    prodi: "Pendidikan Bahasa Daerah",
    fakultas: "FBSB",
    jabatan: "Humas",
    foto: "/anggota/estu.jpg",
  },
  {
    nama: "David Andriawan",
    prodi: "Pendidikan Geografi",
    fakultas: "FISHIPOL",
    jabatan: "Logistik",
    foto: "/anggota/david.jpg",
  },
  {
    nama: "Ade Rahma Inayah",
    prodi: "Pendidikan Geografi",
    fakultas: "FISHIPOL",
    jabatan: "Sekretaris",
    foto: "/anggota/rahma.jpg",
  },
];
