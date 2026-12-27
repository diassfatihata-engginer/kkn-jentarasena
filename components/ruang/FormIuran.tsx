"use client";

import { useState } from "react";
import type { Kas } from "@/lib/sheet";
import { judul, rupiah, tanggalPanjang } from "@/lib/format";
import { Info, type Hasil, type Kirim } from "@/components/ruang/bersama";

export default function FormIuran({ kas, hariIni, kirim, selesai }: { kas: Kas; hariIni: string; kirim: Kirim; selesai: () => void }) {
  const terakhir = Math.max(0, kas.minggu.filter((m) => m <= hariIni).length - 1);
  const [ke, setKe] = useState(terakhir);
  const [ubah, setUbah] = useState<Record<string, boolean>>({});
  const [sibuk, setSibuk] = useState(false);
  const [info, setInfo] = useState<Hasil | null>(null);

  const minggu = kas.minggu[ke];
  const kunci = (nama: string) => `${nama}|${minggu}`;
  const nilai = (a: Kas["anggota"][number]) => ubah[kunci(a.nama)] ?? a.bayar[ke] === true;
  const jumlah = Object.keys(ubah).length;

  function atur(a: Kas["anggota"][number], v: boolean) {
    setInfo(null);
    setUbah((l) => {
      const baru = { ...l };
      if (v === (a.bayar[ke] === true)) delete baru[kunci(a.nama)];
      else baru[kunci(a.nama)] = v;
      return baru;
    });
  }

  async function simpan() {
    setSibuk(true);
    const perubahan = Object.entries(ubah).map(([k, v]) => {
      const [nama, m] = k.split("|");
      return { nama, minggu: m, nilai: v };
    });
    const h = await kirim({ aksi: "bayar", perubahan });
    setInfo(h.ok ? { ok: true, pesan: `${h.diubah} iuran tersimpan.` } : h);
    if (h.ok) {
      setUbah({});
      selesai();
    }
    setSibuk(false);
  }

  return (
    <section>
      <label className="block max-w-sm font-bold">
        Minggu iuran
        <select value={ke} onChange={(e) => setKe(Number(e.target.value))} className="isian">
          {kas.minggu.map((m, i) => (
            <option key={m} value={i}>
              {tanggalPanjang(m)}, {rupiah(kas.tarif[i])} ({kas.anggota.filter((a) => a.bayar[i]).length} dari {kas.anggota.length} lunas)
            </option>
          ))}
        </select>
      </label>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-bold">Centang yang sudah bayar</p>
        <button type="button" className="font-bold underline" onClick={() => kas.anggota.forEach((a) => atur(a, true))}>
          Centang semua
        </button>
      </div>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {kas.anggota.map((a) => (
          <li key={a.nama}>
            <label className={`flex min-h-13 cursor-pointer items-center gap-3 rounded-xl px-4 font-semibold ${nilai(a) ? "bg-sawah" : "bg-kertas"}`}>
              <input type="checkbox" checked={nilai(a)} onChange={(e) => atur(a, e.target.checked)} className="size-5 accent-tinta" />
              {judul(a.nama)}
              {kunci(a.nama) in ubah && <span className="ml-auto text-sm">belum disimpan</span>}
            </label>
          </li>
        ))}
      </ul>
      <Info hasil={info} />
      <button type="button" onClick={simpan} disabled={sibuk || jumlah === 0} className="tombol mt-5 bg-biru text-kertas">
        {sibuk ? "Menyimpan..." : jumlah ? `Simpan ${jumlah} iuran` : "Simpan iuran"}
      </button>
    </section>
  );
}
