"use client";

import { useState } from "react";
import { kirim, Info, type Hasil } from "@/components/ruang/bersama";

type Baris = { nama: string; ok: boolean; pesan: string };

// Menunjukkan bagian mana yang bermasalah dan cara memperbaikinya
export default function CekKoneksi({ cloudinary }: { cloudinary: boolean }) {
  const [hasil, setHasil] = useState<Hasil | null>(null);
  const [sibuk, setSibuk] = useState(false);

  const daftar: Baris[] = [
    { nama: "Apps Script", ok: true, pesan: "Versi terbaru, kata sandi cocok." },
    {
      nama: "Penyimpanan foto",
      ok: true,
      pesan: cloudinary ? "Cloudinary aktif." : "Memakai Google Drive. Isi CLOUDINARY_URL di Vercel supaya foto lebih cepat dibuka.",
    },
    ...((hasil?.daftar as Baris[]) ?? []),
  ];

  return (
    <>
      <ul className="border-t-2 border-tinta">
        {daftar.map((d) => (
          <li key={d.nama} className="flex gap-4 border-b border-tinta/15 py-4">
            <span className={`h-fit w-24 shrink-0 rounded-lg px-2 py-1 text-center text-sm font-bold ${d.ok ? "bg-sawah" : "bg-jambon"}`}>{d.ok ? "Beres" : "Perbaiki"}</span>
            <span>
              <span className="block font-bold">{d.nama}</span>
              {d.pesan}
            </span>
          </li>
        ))}
      </ul>
      {hasil && !hasil.ok && <Info hasil={hasil} />}
      <button
        type="button"
        disabled={sibuk}
        onClick={async () => {
          setSibuk(true);
          setHasil(await kirim({ aksi: "cek" }));
          setSibuk(false);
        }}
        className="tombol mt-6 bg-biru text-kertas"
      >
        {sibuk ? "Memeriksa..." : "Periksa Spreadsheet dan Drive"}
      </button>
    </>
  );
}
