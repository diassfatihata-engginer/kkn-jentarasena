export type Proker = {
  nama: string;
  kategori: string;
  status: "Perencanaan" | "Berjalan" | "Selesai";
  progres: number; // 0 sampai 100
  pic: string;
  deskripsi: string;
};

export const proker: Proker[] = [
  {
    nama: "Digitalisasi Informasi Desa",
    kategori: "Teknologi",
    status: "Berjalan",
    progres: 60,
    pic: "Nama Ketua",
    deskripsi: "Contoh: membuat media informasi digital untuk desa.",
  },
  {
    nama: "Pelatihan UMKM",
    kategori: "Pemberdayaan",
    status: "Perencanaan",
    progres: 10,
    pic: "Nama Anggota 2",
    deskripsi: "Contoh: pendampingan promosi digital untuk pelaku UMKM.",
  },
  {
    nama: "Mural Kampung",
    kategori: "Seni Budaya",
    status: "Selesai",
    progres: 100,
    pic: "Nama Anggota 3",
    deskripsi: "Contoh: karya mural bertema budaya lokal bersama warga.",
  },
];