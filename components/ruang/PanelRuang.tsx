"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { JamAnggota, Kas, Posting } from "@/lib/sheet";
import type { Proker } from "@/data/proker";
import { jam as fmt, judul } from "@/lib/format";
import { kirim } from "@/components/ruang/bersama";
import RingkasanKas from "@/components/ruang/RingkasanKas";
import FormIuran from "@/components/ruang/FormIuran";
import FormPengeluaran from "@/components/ruang/FormPengeluaran";
import FormProker from "@/components/ruang/FormProker";
import FormFoto from "@/components/ruang/FormFoto";
import DaftarPosting from "@/components/ruang/DaftarPosting";
import FormJam from "@/components/ruang/FormJam";
import FormKarya from "@/components/ruang/FormKarya";
import type { Karya } from "@/lib/karya";
import CekKoneksi from "@/components/ruang/CekKoneksi";

const TAB = { kas: "Kas", proker: "Progres program", karya: "Karya prodi", foto: "Foto", jam: "Jam", cek: "Cek koneksi" };
type Tab = keyof typeof TAB;

export default function PanelRuang(props: {
  awal: string;
  bendahara: boolean;
  kas: Kas;
  jam: { target: number; anggota: JamAnggota[] };
  proker: Proker[];
  posting: Posting[];
  karya: Karya[];
  versi: number;
  cloudinary: boolean;
  hariIni: string;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>(props.awal in TAB ? (props.awal as Tab) : "kas");
  const segarkan = () => router.refresh();
  const namaProker = [...props.proker.map((p) => p.nama), "Umum / Lainnya"];

  async function keluar() {
    await fetch("/api/masuk", { method: "DELETE" });
    router.refresh();
  }

  return (
    <>
      <p className="mt-2 flex flex-wrap gap-x-4">
        Masuk sebagai {props.bendahara ? "bendahara" : "anggota"}.
        <button type="button" onClick={keluar} className="font-bold underline">
          Keluar
        </button>
      </p>
      <div role="tablist" aria-label="Isi ruang anggota" className="mt-6 flex flex-wrap gap-2">
        {(Object.keys(TAB) as Tab[]).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`tombol px-4 ${tab === t ? "bg-tinta text-white" : "bg-kertas"}`}>
            {TAB[t]}
          </button>
        ))}
      </div>
      <div className="mt-10">
        {tab === "kas" && (
          <>
            <RingkasanKas kas={props.kas} hariIni={props.hariIni} />
            {props.bendahara ? (
              <>
                <h2 className="judul-bagian mt-16 mb-6">Catat iuran</h2>
                <FormIuran kas={props.kas} hariIni={props.hariIni} kirim={kirim} selesai={segarkan} />
                <h2 className="judul-bagian mt-16 mb-6">Catat pengeluaran</h2>
                <FormPengeluaran hariIni={props.hariIni} kirim={kirim} selesai={segarkan} />
              </>
            ) : (
              <p className="mt-10 rounded-2xl bg-kertas p-5">Kas hanya bisa diubah bendahara. Kalau ada yang keliru, hubungi bendahara.</p>
            )}
          </>
        )}
        {tab === "proker" && <FormProker proker={props.proker} hariIni={props.hariIni} selesai={segarkan} />}
        {tab === "karya" &&
          (props.versi < 7 ? (
            <p className="rounded-xl bg-jambon px-4 py-3 font-semibold">Apps Script masih versi {props.versi}. Tempel kode versi 7, jalankan siapkan, lalu deploy versi baru.</p>
          ) : (
            <FormKarya karya={props.karya} selesai={segarkan} />
          ))}
        {tab === "foto" && (
          <>
            <FormFoto proker={namaProker} hariIni={props.hariIni} selesai={segarkan} />
            <DaftarPosting posting={props.posting} selesai={segarkan} />
          </>
        )}
        {tab === "jam" && (
          <>
            <FormJam anggota={props.jam.anggota.map((a) => a.nama)} proker={namaProker} hariIni={props.hariIni} kirim={kirim} selesai={segarkan} />
            <h2 className="judul-bagian mt-16">Jam tiap anggota</h2>
            <ul className="mt-6 grid gap-x-16 gap-y-5 md:grid-cols-2">
              {props.jam.anggota.map((a) => (
                <li key={a.nama}>
                  <div className="flex justify-between gap-4">
                    <span className="font-bold">{judul(a.nama)}</span>
                    <span className="tabular-nums">
                      {fmt(a.total)} dari {fmt(props.jam.target)} jam
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-kertas">
                    <div className="h-full bg-biru" style={{ width: `${Math.min(100, (a.total / (props.jam.target || 1)) * 100)}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
        {tab === "cek" && <CekKoneksi cloudinary={props.cloudinary} />}
      </div>
    </>
  );
}
