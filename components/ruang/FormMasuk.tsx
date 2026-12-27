"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FormMasuk({ kader = false }: { kader?: boolean }) {
  const router = useRouter();
  const [sandi, setSandi] = useState("");
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState("");

  async function masuk(e: React.FormEvent) {
    e.preventDefault();
    setSibuk(true);
    setGalat("");
    try {
      const res = await fetch("/api/masuk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sandi }) });
      const h = await res.json();
      if (h.ok) {
        // Sandi kader membuka posyandu, sandi anggota membuka Ruang anggota
        const tujuan = h.peran === "kader" ? "/desa/posyandu" : "/ruang";
        if (kader === (h.peran === "kader")) router.refresh();
        else router.push(tujuan);
        return;
      }
      setGalat(h.pesan);
    } catch {
      setGalat("Internet terputus. Coba lagi.");
    }
    setSibuk(false);
  }

  return (
    <form onSubmit={masuk} className="mt-6 max-w-md">
      <p className="text-lg leading-relaxed">{kader ? "Khusus kader posyandu. Data anak tidak ditampilkan untuk umum." : "Khusus anggota kelompok: melihat kas, mengunggah foto dan karya prodi, serta memperbarui program kerja."}</p>
      <label className="mt-6 block font-bold">
        {kader ? "Kata sandi kader" : "Kata sandi"}
        <input type="password" required autoComplete="current-password" value={sandi} onChange={(e) => setSandi(e.target.value)} className="isian" />
      </label>
      {galat && (
        <p role="alert" className="mt-3 rounded-xl bg-jambon px-4 py-3 font-semibold">
          {galat}
        </p>
      )}
      <button disabled={sibuk} className="tombol mt-5 bg-biru text-white">
        {sibuk ? "Memeriksa..." : "Masuk"}
      </button>
    </form>
  );
}
