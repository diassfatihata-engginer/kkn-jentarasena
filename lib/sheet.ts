import { connection } from "next/server";
import { bacaSkrip } from "@/lib/skrip";
import { proker as prokerBawaan, type Proker } from "@/data/proker";
import type { Karya } from "@/lib/karya";
import { kelompok } from "@/data/kelompok";

export type Kas = {
  minggu: string[]; // contoh: "2026-11-27"
  tarif: number[]; // iuran per orang pada tiap minggu, urutannya sama dengan minggu
  anggota: { nama: string; bayar: boolean[] }[];
  pengeluaran: { tanggal: string; keterangan: string; kategori: string; nominal: number }[];
};
export type JamAnggota = { nama: string; total: number };
export type Kegiatan = { tanggal: string; kegiatan: string; proker: string; durasi: number; hadir: number };
export type Riwayat = { tanggal: string; proker: string; status: string; progres: number; catatan: string; oleh: string };
export type Posting = { tanggal: string; judul: string; caption: string; proker: string; foto: string[]; oleh: string };

export type DataPublik = {
  masalah: string; // kosong kalau Spreadsheet terbaca
  proker: Proker[];
  riwayat: Riwayat[];
  posting: Posting[]; // terbaru lebih dulu
  karya: Karya[]; // peta, busana, pranatacara, mural
  jam: { target: number; rata: number; logbook: Kegiatan[] };
};

export const VERSI_SKRIP = 7;

// Data yang boleh dilihat siapa saja. Kas dan data anak tidak pernah ada di sini.
export async function ambilPublik(): Promise<DataPublik> {
  await connection();
  const d = await bacaSkrip();
  const versi = Number(d.versi ?? 0);
  const lama = d.ok !== false && versi < 6;
  const baik = d.ok !== false && !lama;
  const daftar = <T,>(x: unknown) => (baik && Array.isArray(x) ? (x as T[]) : []);
  // Script versi 6 masih berisi daftar proker lama, jadi dipakai daftar hasil rapat 5
  const proker = versi >= VERSI_SKRIP ? daftar<Proker>(d.proker) : [];
  return {
    masalah: lama ? "Kode Apps Script masih versi lama. Tempel kode versi 7, jalankan siapkan, lalu deploy versi baru." : baik ? "" : (d.pesan ?? "Data belum bisa dimuat."),
    proker: proker.length ? proker : prokerBawaan,
    riwayat: daftar<Riwayat>(d.riwayat),
    posting: daftar<Posting>(d.dokumentasi).slice().reverse(),
    karya: daftar<Karya>(d.karya),
    jam: baik && d.jam ? (d.jam as DataPublik["jam"]) : { target: kelompok.targetJam, rata: 0, logbook: [] },
  };
}
