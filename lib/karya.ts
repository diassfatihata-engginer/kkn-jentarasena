import type { Bagian } from "@/components/Logo";

export type RuangKarya = "peta" | "busana" | "pranatacara" | "mural";
export type Karya = {
  id: string;
  ruang: RuangKarya;
  golongan: string;
  judul: string;
  isi: string;
  tambahan: string;
  gambar: string[];
  status: string;
  oleh: string;
  diperbarui: string;
};

// Empat ruang desa. Tiap keping logo membuka satu ruang.
export const ruangDesa: { href: string; keping: Bagian; judul: string; isi: string; kelas: string }[] = [
  { href: "/desa/posyandu", keping: "pohon", judul: "Tumbuh kembang", isi: "Timbangan digital posyandu yang mencatat berat dan tinggi anak langsung ke website.", kelas: "bg-[#e6f1cf]" },
  { href: "/desa/budaya", keping: "buku", judul: "Budaya Jawa", isi: "Busana gagrak Yogyakarta dan Surakarta, serta teks pranatacara untuk latihan.", kelas: "bg-[#dbe7ff]" },
  { href: "/desa/mural", keping: "bata", judul: "Mural desa", isi: "Rancangan mural yang bisa dicoba di tembok sebelum dilukis.", kelas: "bg-[#ffe1e6]" },
  { href: "/desa/peta", keping: "matahari", judul: "Peta desa", isi: "Batas wilayah, fasilitas umum, dan jalur aman saat terjadi bencana.", kelas: "bg-mentega" },
];

// Isian yang tampil di Ruang anggota untuk tiap jenis karya
export const isianKarya: Record<
  RuangKarya,
  { nama: string; prodi: string; halaman: string; golongan?: { label: string; pilihan: string[] }; judul: string; isi: string; tambahan?: string; gambar?: string; status?: string[]; panjang?: boolean }
> = {
  peta: {
    nama: "Peta desa",
    prodi: "Geografi",
    halaman: "/desa/peta",
    golongan: { label: "Jenis peta", pilihan: ["Peta administrasi", "Peta mitigasi bencana", "Peta lainnya"] },
    judul: "Judul peta",
    isi: "Penjelasan isi peta",
    tambahan: "Keterangan simbol, satu baris satu simbol",
    gambar: "Gambar peta (JPG atau PNG)",
  },
  busana: {
    nama: "Busana Jawa",
    prodi: "Bahasa Jawa",
    halaman: "/desa/budaya",
    golongan: { label: "Gagrak", pilihan: ["Yogyakarta", "Surakarta"] },
    judul: "Nama busana",
    isi: "Penjelasan busana",
    tambahan: "Kelengkapan, satu baris satu barang",
    gambar: "Foto atau desain busana",
  },
  pranatacara: {
    nama: "Teks pranatacara",
    prodi: "Bahasa Jawa",
    halaman: "/desa/budaya#pranatacara",
    judul: "Nama bagian, misalnya Pambuka",
    isi: "Teks bahasa Jawa",
    tambahan: "Arti dalam bahasa Indonesia",
    panjang: true,
  },
  mural: {
    nama: "Desain mural",
    prodi: "Seni Rupa",
    halaman: "/desa/mural",
    judul: "Judul mural",
    isi: "Cerita di balik mural",
    tambahan: "Lokasi tembok",
    gambar: "Desain mural. Latar putih akan menyatu dengan tembok",
    status: ["Rancangan", "Disetujui warga", "Sedang dilukis", "Selesai"],
  },
};
