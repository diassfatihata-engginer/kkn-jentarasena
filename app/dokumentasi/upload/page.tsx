"use client";

import { useState } from "react";
import Link from "next/link";
import { proker } from "@/data/proker";

type Item = {
  id: number;
  file: File;
  preview: string;
  caption: string;
  status: "menunggu" | "mengunggah" | "berhasil" | "gagal";
  pesan: string;
};

const hariIni = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });

// Kecilkan foto dari HP (maks 1600 px) supaya cepat diunggah
async function kompres(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const skala = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * skala);
  canvas.height = Math.round(bitmap.height * skala);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Browser tidak mendukung pengolahan gambar.");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.82));
  if (!blob) throw new Error("Gagal memproses foto.");
  const dataUrl: string = await new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result));
    fr.onerror = () => reject(new Error("Gagal membaca foto."));
    fr.readAsDataURL(blob);
  });
  return dataUrl.split(",")[1];
}

const kolom =
  "mt-1 w-full rounded-xl border-2 border-ocean bg-white px-3 py-2 text-sm outline-none focus:border-blush";

export default function UploadPage() {
  const [sandi, setSandi] = useState("");
  const [tanggal, setTanggal] = useState(""); // kosong = hari ini
  const [judulKegiatan, setJudulKegiatan] = useState("");
  const [prokerDipilih, setProkerDipilih] = useState("Umum / Lainnya");
  const [oleh, setOleh] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [sibuk, setSibuk] = useState(false);

  function pilihFoto(files: FileList | null) {
    if (!files) return;
    const baru: Item[] = Array.from(files).map((file, i) => ({
      id: Date.now() + i,
      file,
      preview: URL.createObjectURL(file),
      caption: "",
      status: "menunggu",
      pesan: "",
    }));
    setItems((lama) => [...lama, ...baru]);
  }

  function ubah(id: number, sebagian: Partial<Item>) {
    setItems((lama) => lama.map((x) => (x.id === id ? { ...x, ...sebagian } : x)));
  }

  async function kirim() {
    if (!sandi) return alert("Isi kata sandi unggah dulu.");
    if (!judulKegiatan.trim()) return alert("Isi judul kegiatan dulu.");
    setSibuk(true);
    for (const it of items) {
      if (it.status === "berhasil") continue;
      ubah(it.id, { status: "mengunggah", pesan: "" });
      try {
        const dataBase64 = await kompres(it.file);
        const res = await fetch("/api/dokumentasi", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            passcode: sandi,
            dataBase64,
            mime: "image/jpeg",
            namaFile: it.file.name.replace(/\.[^.]+$/, "") + ".jpg",
            tanggal: tanggal || hariIni(),
            judul: judulKegiatan,
            caption: it.caption,
            proker: prokerDipilih,
            oleh,
          }),
        });
        const hasil = await res.json();
        if (hasil.ok) ubah(it.id, { status: "berhasil", pesan: "Terunggah" });
        else ubah(it.id, { status: "gagal", pesan: hasil.pesan ?? "Gagal." });
      } catch (e) {
        ubah(it.id, { status: "gagal", pesan: e instanceof Error ? e.message : "Gagal." });
      }
    }
    setSibuk(false);
  }

  const sisa = items.filter((x) => x.status !== "berhasil").length;

  return (
    <main className="mx-auto max-w-3xl px-5 py-14">
      <p className="inline-block rounded-full bg-blush px-4 py-1 text-sm font-semibold">Khusus anggota</p>
      <h1 className="font-display mt-4 text-4xl font-extrabold md:text-5xl">Tambah Foto</h1>
      <p className="mt-3 text-lg">
        Pilih foto, tulis caption, lalu unggah. Foto akan tersimpan di Google Drive dan langsung muncul di
        halaman{" "}
        <Link href="/dokumentasi" className="font-semibold underline">
          Dokumentasi
        </Link>
        .
      </p>

      <section className="mt-8 grid gap-4 rounded-3xl border-2 border-ocean bg-white p-6 sm:grid-cols-2">
        <label className="text-sm font-semibold sm:col-span-2">
          Kata sandi unggah
          <input type="password" value={sandi} onChange={(e) => setSandi(e.target.value)} className={kolom} />
        </label>
        <label className="text-sm font-semibold">
          Tanggal kegiatan (kosongkan = hari ini)
          <input type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} className={kolom} />
        </label>
        <label className="text-sm font-semibold">
          Nama kamu
          <input value={oleh} onChange={(e) => setOleh(e.target.value)} placeholder="contoh: Dwi" className={kolom} />
        </label>
        <label className="text-sm font-semibold sm:col-span-2">
          Judul kegiatan
          <input
            value={judulKegiatan}
            onChange={(e) => setJudulKegiatan(e.target.value)}
            placeholder="contoh: Kerja bakti di mushola"
            className={kolom}
          />
        </label>
        <label className="text-sm font-semibold sm:col-span-2">
          Proker terkait
          <select value={prokerDipilih} onChange={(e) => setProkerDipilih(e.target.value)} className={kolom}>
            {proker.map((p) => (
              <option key={p.nama}>{p.nama}</option>
            ))}
            <option>Umum / Lainnya</option>
          </select>
        </label>
      </section>

      <section className="mt-6">
        <label className="inline-block cursor-pointer rounded-full bg-ocean px-6 py-3 font-semibold text-butter">
          Pilih foto
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              pilihFoto(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
        <span className="ml-3 text-sm">{items.length} foto dipilih</span>
      </section>

      <ul className="mt-6 space-y-4">
        {items.map((it) => (
          <li key={it.id} className="flex gap-4 rounded-3xl border-2 border-ocean bg-white p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={it.preview} alt="" className="h-24 w-24 shrink-0 rounded-2xl bg-sky object-cover" />
            <div className="flex-1">
              <input
                value={it.caption}
                onChange={(e) => ubah(it.id, { caption: e.target.value })}
                placeholder="Caption foto (boleh dikosongkan)"
                disabled={it.status === "berhasil"}
                className={kolom}
              />
              <p
                className={`mt-2 text-xs font-semibold ${
                  it.status === "berhasil" ? "text-pistachio" : it.status === "gagal" ? "text-blush" : ""
                }`}
              >
                {it.status === "menunggu" && "Menunggu diunggah"}
                {it.status === "mengunggah" && "Mengunggah..."}
                {it.status === "berhasil" && "Berhasil diunggah"}
                {it.status === "gagal" && `Gagal: ${it.pesan}`}
              </p>
            </div>
            {it.status !== "berhasil" && it.status !== "mengunggah" && (
              <button
                type="button"
                onClick={() => setItems((l) => l.filter((x) => x.id !== it.id))}
                className="self-start text-sm font-semibold underline"
              >
                Hapus
              </button>
            )}
          </li>
        ))}
      </ul>

      {items.length > 0 && (
        <button
          type="button"
          onClick={kirim}
          disabled={sibuk || sisa === 0}
          className="mt-6 rounded-full bg-pistachio px-8 py-3 font-semibold text-white disabled:opacity-50"
        >
          {sibuk ? "Mengunggah..." : sisa === 0 ? "Semua sudah terunggah" : `Unggah ${sisa} foto`}
        </button>
      )}
    </main>
  );
}
