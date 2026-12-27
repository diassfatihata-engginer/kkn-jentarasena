"use client";

import { useState } from "react";
import { rupiah } from "@/lib/format";
import { Info, type Hasil, type Kirim } from "@/components/ruang/bersama";

const KATEGORI = ["Administrasi", "Konsumsi", "Transportasi", "Peralatan", "Proker", "Lain-lain"];

export default function FormPengeluaran({ hariIni, kirim, selesai }: { hariIni: string; kirim: Kirim; selesai: () => void }) {
  const [tanggal, setTanggal] = useState(hariIni);
  const [kategori, setKategori] = useState(KATEGORI[0]);
  const [keterangan, setKeterangan] = useState("");
  const [nominal, setNominal] = useState("");
  const [sibuk, setSibuk] = useState(false);
  const [info, setInfo] = useState<Hasil | null>(null);

  async function simpan(e: React.FormEvent) {
    e.preventDefault();
    setSibuk(true);
    const h = await kirim({ aksi: "pengeluaran", tanggal, kategori, keterangan, nominal: Number(nominal) });
    setInfo(h.ok ? { ok: true, pesan: `${keterangan} ${rupiah(Number(nominal))} tersimpan.` } : h);
    if (h.ok) {
      setKeterangan("");
      setNominal("");
      selesai();
    }
    setSibuk(false);
  }

  return (
    <form onSubmit={simpan} className="grid gap-5 sm:grid-cols-2">
      <label className="font-bold sm:col-span-2">
        Untuk apa
        <input required maxLength={150} value={keterangan} onChange={(e) => setKeterangan(e.target.value)} placeholder="Fotokopi proposal" className="isian" />
      </label>
      <label className="font-bold">
        Jumlah {nominal && `(${rupiah(Number(nominal))})`}
        <input
          required
          inputMode="numeric"
          value={nominal}
          onChange={(e) => setNominal(e.target.value.replace(/\D/g, "").slice(0, 10))}
          placeholder="25000"
          className="isian"
        />
      </label>
      <label className="font-bold">
        Tanggal
        <input required type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} className="isian" />
      </label>
      <label className="font-bold">
        Kategori
        <select value={kategori} onChange={(e) => setKategori(e.target.value)} className="isian">
          {KATEGORI.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </label>
      <div className="sm:col-span-2">
        <button disabled={sibuk} className="tombol bg-biru text-kertas">
          {sibuk ? "Menyimpan..." : "Simpan pengeluaran"}
        </button>
        <Info hasil={info} />
      </div>
    </form>
  );
}
