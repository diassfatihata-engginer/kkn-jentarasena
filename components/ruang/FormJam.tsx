"use client";

import { useState } from "react";
import { jam, judul } from "@/lib/format";
import { Info, type Hasil, type Kirim } from "@/components/ruang/bersama";

const menit = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3, 5));

export default function FormJam({
  anggota,
  proker,
  hariIni,
  kirim,
  selesai,
}: {
  anggota: string[];
  proker: string[];
  hariIni: string;
  kirim: Kirim;
  selesai: () => void;
}) {
  const [kegiatan, setKegiatan] = useState("");
  const [dariProker, setDariProker] = useState("Umum / Lainnya");
  const [tanggal, setTanggal] = useState(hariIni);
  const [mulai, setMulai] = useState("09:00");
  const [akhir, setAkhir] = useState("12:00");
  const [hadir, setHadir] = useState<string[]>([]);
  const [sibuk, setSibuk] = useState(false);
  const [info, setInfo] = useState<Hasil | null>(null);

  const durasi = mulai && akhir ? ((menit(akhir) - menit(mulai) + 1440) % 1440) / 60 : 0;

  async function simpan(e: React.FormEvent) {
    e.preventDefault();
    setSibuk(true);
    const h = await kirim({ aksi: "jam", kegiatan, proker: dariProker, tanggal, mulai, selesai: akhir, hadir });
    setInfo(h.ok ? { ok: true, pesan: `${kegiatan} tersimpan: ${jam(durasi)} jam untuk ${hadir.length} anggota.` } : h);
    if (h.ok) {
      setKegiatan("");
      setHadir([]);
      selesai();
    }
    setSibuk(false);
  }

  return (
    <form onSubmit={simpan} className="grid gap-5 sm:grid-cols-2">
      <label className="font-bold sm:col-span-2">
        Nama kegiatan
        <input required maxLength={150} value={kegiatan} onChange={(e) => setKegiatan(e.target.value)} placeholder="Survei lokasi" className="isian" />
      </label>
      <label className="font-bold">
        Tanggal
        <input required type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} className="isian" />
      </label>
      <label className="font-bold">
        Proker
        <select value={dariProker} onChange={(e) => setDariProker(e.target.value)} className="isian">
          {proker.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>
      <label className="font-bold">
        Mulai
        <input required type="time" value={mulai} onChange={(e) => setMulai(e.target.value)} className="isian" />
      </label>
      <label className="font-bold">
        Selesai
        <input required type="time" value={akhir} onChange={(e) => setAkhir(e.target.value)} className="isian" />
      </label>
      <fieldset className="sm:col-span-2">
        <legend className="font-bold">Siapa yang hadir</legend>
        <button type="button" className="mt-1 font-bold underline" onClick={() => setHadir(hadir.length === anggota.length ? [] : anggota)}>
          {hadir.length === anggota.length ? "Kosongkan" : "Semua hadir"}
        </button>
        <div className="mt-3 flex flex-wrap gap-2">
          {anggota.map((n) => (
            <label key={n} className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-xl px-4 font-semibold ${hadir.includes(n) ? "bg-sawah" : "bg-kertas"}`}>
              <input
                type="checkbox"
                checked={hadir.includes(n)}
                onChange={(e) => setHadir(e.target.checked ? [...hadir, n] : hadir.filter((x) => x !== n))}
                className="size-5 accent-tinta"
              />
              {judul(n)}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <p>
          Tiap anggota yang hadir mendapat <strong>{jam(durasi)} jam</strong>.
        </p>
        <button disabled={sibuk || hadir.length === 0 || durasi === 0} className="tombol mt-3 bg-biru text-kertas">
          {sibuk ? "Menyimpan..." : "Simpan jam"}
        </button>
        <Info hasil={info} />
      </div>
    </form>
  );
}
