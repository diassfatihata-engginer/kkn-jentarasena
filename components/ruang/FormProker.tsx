"use client";

import { useState } from "react";
import type { Proker, Status } from "@/data/proker";
import { Info, kirim, type Hasil } from "@/components/ruang/bersama";

export default function FormProker({ proker, hariIni, selesai }: { proker: Proker[]; hariIni: string; selesai: () => void }) {
  const [nama, setNama] = useState(proker[0]?.nama ?? "");
  const p = proker.find((x) => x.nama === nama);
  const [progres, setProgres] = useState(p?.progres ?? 0);
  const [status, setStatus] = useState<Status>(p?.status ?? "Perencanaan");
  const [catatan, setCatatan] = useState("");
  const [oleh, setOleh] = useState("");
  const [tanggal, setTanggal] = useState(hariIni);
  const [sibuk, setSibuk] = useState(false);
  const [info, setInfo] = useState<Hasil | null>(null);

  function pilih(n: string) {
    const x = proker.find((q) => q.nama === n);
    setNama(n);
    setProgres(x?.progres ?? 0);
    setStatus(x?.status ?? "Perencanaan");
    setInfo(null);
  }
  function aturProgres(n: number) {
    setProgres(n);
    setStatus(n === 0 ? "Perencanaan" : n === 100 ? "Selesai" : "Berjalan");
  }

  async function simpan(e: React.FormEvent) {
    e.preventDefault();
    setSibuk(true);
    const h = await kirim({ aksi: "proker", nama, progres, status, catatan, oleh, tanggal });
    setInfo(h.ok ? { ok: true, pesan: `${nama} sekarang ${progres}%.` } : h);
    if (h.ok) {
      setCatatan("");
      selesai();
    }
    setSibuk(false);
  }

  return (
    <form onSubmit={simpan} className="grid gap-6 sm:grid-cols-2">
      <label className="font-bold sm:col-span-2">
        Program
        <select value={nama} onChange={(e) => pilih(e.target.value)} className="isian">
          {proker.map((x) => (
            <option key={x.nama} value={x.nama}>
              {x.nama} ({x.progres}%)
            </option>
          ))}
        </select>
      </label>
      <label className="font-bold sm:col-span-2">
        <span className="flex items-baseline justify-between">
          Progres
          <span className="font-display text-4xl tabular-nums">{progres}%</span>
        </span>
        <input type="range" min={0} max={100} step={5} value={progres} onChange={(e) => aturProgres(Number(e.target.value))} className="mt-3 h-8 w-full cursor-pointer accent-biru" />
      </label>
      <fieldset className="sm:col-span-2">
        <legend className="font-bold">Status</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {(["Perencanaan", "Berjalan", "Selesai"] as const).map((s) => (
            <label key={s} className={`tombol cursor-pointer px-4 focus-within:outline-3 focus-within:outline-biru ${status === s ? "bg-tinta text-kertas" : "bg-kertas"}`}>
              <input type="radio" name="status" checked={status === s} onChange={() => setStatus(s)} className="sr-only" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="font-bold sm:col-span-2">
        Kabar terbaru
        <textarea required maxLength={500} rows={3} value={catatan} onChange={(e) => setCatatan(e.target.value)} placeholder="Lahan sudah dibersihkan bersama karang taruna, minggu depan mulai tanam." className="isian" />
      </label>
      <label className="font-bold">
        Tanggal
        <input required type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} className="isian" />
      </label>
      <label className="font-bold">
        Nama kamu
        <input maxLength={60} value={oleh} onChange={(e) => setOleh(e.target.value)} placeholder="Dwi" className="isian" />
      </label>
      <div className="sm:col-span-2">
        <button disabled={sibuk || !nama} className="tombol bg-biru text-kertas">
          {sibuk ? "Menyimpan..." : "Simpan perkembangan"}
        </button>
        <Info hasil={info} />
      </div>
    </form>
  );
}
