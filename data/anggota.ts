export type Anggota = {
  nama: string;
  prodi: string;
  fakultas: string;
  jabatan: string;
  keahlian: string[];
  foto: string; // contoh: "/anggota/ketua.jpg", kosongkan "" bila belum ada
};

export const anggota: Anggota[] = [
  {
    nama: "Nama Ketua",
    prodi: "Pendidikan Teknik Elektronika",
    fakultas: "Fakultas Teknik",
    jabatan: "Ketua Kelompok",
    keahlian: ["IoT", "Web", "Koordinasi"],
    foto: "",
  },
  {
    nama: "Nama Anggota 2",
    prodi: "Ilmu Komunikasi",
    fakultas: "FISIP",
    jabatan: "Sekretaris",
    keahlian: ["Menulis", "Humas"],
    foto: "",
  },
  {
    nama: "Nama Anggota 3",
    prodi: "Pendidikan Seni Rupa",
    fakultas: "Fakultas Seni Budaya",
    jabatan: "Divisi Kreatif",
    keahlian: ["Desain", "Ilustrasi"],
    foto: "",
  },
];