"use client";

import { useEffect, useState } from "react";
import AlatTimbang from "@/components/posyandu/AlatTimbang";

const LANGKAH = [
  ["Kader memilih nama anak", "Nama anak dipilih dari daftar di HP atau laptop."],
  ["Anak naik ke timbangan", "Alat menimbang berat dan mengukur tinggi tanpa menyentuh anak."],
  ["Data masuk sendiri", "Berat dan tinggi langsung tercatat atas nama anak itu, lengkap dengan umurnya."],
];

// Peragaan cara kerja untuk umum. Tidak memakai data anak sungguhan.
export default function Peragaan() {
  const [n, setN] = useState(0);
  const [berat, setBerat] = useState(0);

  useEffect(() => {
    if (n !== 1) return;
    let b = 0;
    const t = setInterval(() => {
      b = Math.min(11.2, b + 0.8);
      setBerat(b);
      if (b >= 11.2) {
        clearInterval(t);
        setTimeout(() => setN(2), 700);
      }
    }, 90);
    return () => clearInterval(t);
  }, [n]);

  return (
    <div className="grid items-center gap-10 rounded-3xl bg-[#e6f1cf] p-6 md:grid-cols-2 md:p-12">
      <AlatTimbang anak={n > 0} angka={n === 0 ? "0,0 kg" : n === 1 ? `${berat.toFixed(1).replace(".", ",")} kg` : "11,2 kg"} className="mx-auto w-full max-w-xs" />
      <div>
        <ol className="space-y-5">
          {LANGKAH.map(([a, b], i) => (
            <li key={a} className={`transition-opacity duration-300 ${i <= n ? "" : "opacity-35"}`}>
              <p className="font-display text-2xl leading-tight">{a}</p>
              <p className="mt-1 leading-relaxed">{b}</p>
            </li>
          ))}
        </ol>
        <button
          type="button"
          disabled={n === 1}
          onClick={() => {
            setBerat(0);
            setN(n === 0 ? 1 : 0);
          }}
          className="tombol mt-8 bg-biru text-white"
        >
          {n === 0 ? "Coba menimbang" : n === 1 ? "Menimbang..." : "Ulangi"}
        </button>
        <p className="mt-3 text-sm">Angka di peragaan ini hanya contoh.</p>
      </div>
    </div>
  );
}
