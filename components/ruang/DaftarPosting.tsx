"use client";

import { useState } from "react";
import type { Posting } from "@/lib/sheet";
import { urlFoto } from "@/lib/foto";
import { tanggalPanjang } from "@/lib/format";
import { Info, kirim, type Hasil } from "@/components/ruang/bersama";

export default function DaftarPosting({ posting, selesai }: { posting: Posting[]; selesai: () => void }) {
  const [yakin, setYakin] = useState("");
  const [sibuk, setSibuk] = useState(false);
  const [info, setInfo] = useState<Hasil | null>(null);
  if (!posting.length) return null;

  async function hapus(p: Posting) {
    setSibuk(true);
    const h = await kirim({ aksi: "hapusPosting", foto: p.foto[0] });
    setInfo(h.ok ? { ok: true, pesan: "Posting dihapus." } : h);
    setYakin("");
    setSibuk(false);
    if (h.ok) selesai();
  }

  return (
    <section className="mt-16">
      <h2 className="judul-bagian">Posting yang sudah tampil</h2>
      <Info hasil={info} />
      <ul className="mt-5 border-t-2 border-tinta">
        {posting.map((p) => (
          <li key={p.foto[0]} className="flex flex-wrap items-center gap-4 border-b border-tinta/15 py-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={urlFoto(p.foto[0])} alt="" loading="lazy" className="size-16 rounded-lg bg-kertas object-cover" />
            <span className="min-w-0 flex-1">
              <b className="block truncate">{p.judul || "Tanpa judul"}</b>
              <span className="text-sm">{p.tanggal && tanggalPanjang(p.tanggal)}</span>
            </span>
            {yakin === p.foto[0] ? (
              <span className="flex gap-2">
                <button type="button" disabled={sibuk} onClick={() => hapus(p)} className="tombol min-h-11 bg-jambon px-4">
                  {sibuk ? "Menghapus..." : "Ya, hapus fotonya"}
                </button>
                <button type="button" onClick={() => setYakin("")} className="tombol min-h-11 bg-kertas px-4">
                  Batal
                </button>
              </span>
            ) : (
              <button type="button" onClick={() => setYakin(p.foto[0])} className="min-h-11 px-2 font-bold underline">
                Hapus
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
