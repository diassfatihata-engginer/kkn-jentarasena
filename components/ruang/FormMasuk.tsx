"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FormMasuk() {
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
      if (h.ok) return router.refresh();
      setGalat(h.pesan);
    } catch {
      setGalat("Internet terputus. Coba lagi.");
    }
    setSibuk(false);
  }

  return (
    <form onSubmit={masuk} className="mt-6 max-w-md">
      <p className="text-lg leading-relaxed">Khusus anggota kelompok: melihat kas, mengunggah foto, dan memperbarui program kerja.</p>
      <label className="mt-6 block font-bold">
        Kata sandi
        <input type="password" required autoComplete="current-password" value={sandi} onChange={(e) => setSandi(e.target.value)} className="isian" />
      </label>
      {galat && (
        <p role="alert" className="mt-3 rounded-xl bg-jambon px-4 py-3 font-semibold">
          {galat}
        </p>
      )}
      <button disabled={sibuk} className="tombol mt-5 bg-biru text-kertas">
        {sibuk ? "Memeriksa..." : "Masuk"}
      </button>
    </form>
  );
}
