"use client";

import { useState } from "react";
import Link from "next/link";
import { Info, kirim, type Hasil } from "@/components/ruang/bersama";

type Item = { id: string; file: File; preview: string; alamat?: string };

// Foto dari HP dikecilkan (maksimal 1600 px) supaya cepat diunggah
async function kecilkan(file: File): Promise<Blob> {
  let gambar: ImageBitmap;
  try {
    gambar = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error(`${file.name}: format tidak didukung browser ini. Ubah ke JPG dulu (foto iPhone biasanya HEIC).`);
  }
  const skala = Math.min(1, 1600 / Math.max(gambar.width, gambar.height));
  const kanvas = document.createElement("canvas");
  kanvas.width = Math.round(gambar.width * skala);
  kanvas.height = Math.round(gambar.height * skala);
  const ctx = kanvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, kanvas.width, kanvas.height);
  ctx.drawImage(gambar, 0, 0, kanvas.width, kanvas.height);
  gambar.close();
  return new Promise((ya, tidak) => kanvas.toBlob((b) => (b ? ya(b) : tidak(new Error("Foto gagal diproses."))), "image/jpeg", 0.84));
}

const keBase64 = (b: Blob) =>
  new Promise<string>((ya, tidak) => {
    const r = new FileReader();
    r.onload = () => ya(String(r.result).split(",")[1]);
    r.onerror = () => tidak(new Error("Foto gagal dibaca."));
    r.readAsDataURL(b);
  });

type Cloudinary = { url: string; isi: Record<string, string> } | null;

async function unggahSatu(it: Item, cl: Cloudinary): Promise<string> {
  const blob = await kecilkan(it.file);
  if (cl) {
    const f = new FormData();
    f.append("file", blob, "foto.jpg");
    Object.entries(cl.isi).forEach(([k, v]) => f.append(k, v));
    const h = await (await fetch(cl.url, { method: "POST", body: f })).json();
    if (!h.secure_url) throw new Error(`Cloudinary menolak foto: ${h.error?.message ?? "periksa CLOUDINARY_URL"}`);
    return h.secure_url;
  }
  const h = await kirim({ aksi: "fotoDrive", dataBase64: await keBase64(blob), namaFile: it.file.name.replace(/\.[^.]+$/, "") + ".jpg" });
  if (!h.ok) throw new Error(h.pesan ?? "Foto gagal diunggah.");
  return String(h.foto);
}

// Satu posting berisi sampai 10 foto dan satu caption, seperti Instagram
export default function FormFoto({ proker, hariIni, selesai }: { proker: string[]; hariIni: string; selesai: () => void }) {
  const [items, setItems] = useState<Item[]>([]);
  const [judul, setJudul] = useState("");
  const [caption, setCaption] = useState("");
  const [tanggal, setTanggal] = useState(hariIni);
  const [dariProker, setDariProker] = useState("Umum / Lainnya");
  const [oleh, setOleh] = useState("");
  const [langkah, setLangkah] = useState("");
  const [info, setInfo] = useState<Hasil | null>(null);

  function pilih(files: FileList | null) {
    const baru = Array.from(files ?? []).map((file) => ({ id: crypto.randomUUID(), file, preview: URL.createObjectURL(file) }));
    setItems((l) => [...l, ...baru].slice(0, 10));
    setInfo(null);
  }

  async function terbitkan(e: React.FormEvent) {
    e.preventDefault();
    setInfo(null);
    setLangkah("Memeriksa izin...");
    try {
      const izin = await kirim({ aksi: "izin" });
      if (!izin.ok) throw new Error(izin.pesan);
      const alamat: string[] = [];
      for (const [i, it] of items.entries()) {
        setLangkah(`Mengunggah foto ${i + 1} dari ${items.length}...`);
        const a = it.alamat ?? (await unggahSatu(it, izin.cloudinary as Cloudinary));
        // Foto yang sudah terunggah diingat, jadi tidak dikirim ulang kalau foto berikutnya gagal
        setItems((l) => l.map((x) => (x.id === it.id ? { ...x, alamat: a } : x)));
        alamat.push(a);
      }
      setLangkah("Menerbitkan...");
      const h = await kirim({ aksi: "posting", foto: alamat, judul, caption, tanggal, proker: dariProker, oleh });
      if (!h.ok) throw new Error(h.pesan);
      setItems([]);
      setJudul("");
      setCaption("");
      setInfo({ ok: true, pesan: "Posting sudah tampil di Dokumentasi." });
      selesai();
    } catch (err) {
      setInfo({ ok: false, pesan: err instanceof Error ? err.message : "Gagal mengunggah." });
    }
    setLangkah("");
  }

  return (
    <form onSubmit={terbitkan} className="grid gap-8 md:grid-cols-[1fr_1.1fr]">
      <div>
        <label className="grid aspect-square w-full cursor-pointer place-items-center overflow-hidden rounded-2xl bg-kertas text-center font-bold focus-within:outline-3 focus-within:outline-biru">
          {items[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={items[0].preview} alt="Foto pertama" className="size-full object-cover" />
          ) : (
            <span className="p-6">
              <span className="font-display block text-3xl">Pilih foto</span>
              Sampai 10 foto dalam satu posting
            </span>
          )}
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={Boolean(langkah)}
            className="sr-only"
            onChange={(e) => {
              pilih(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
        {items.length > 0 && (
          <ul className="mt-3 grid grid-cols-5 gap-2">
            {items.map((it, i) => (
              <li key={it.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.preview} alt={`Foto ${i + 1}`} className="aspect-square w-full rounded-lg object-cover" />
                <button type="button" disabled={Boolean(langkah)} onClick={() => setItems((l) => l.filter((x) => x.id !== it.id))} aria-label={`Hapus foto ${i + 1}`} className="min-h-8 w-full text-sm font-bold underline">
                  Hapus
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="grid content-start gap-5">
        <label className="font-bold">
          Judul
          <input required maxLength={120} value={judul} onChange={(e) => setJudul(e.target.value)} placeholder="Kerja bakti di mushola" className="isian" />
        </label>
        <label className="font-bold">
          Caption
          <textarea rows={5} maxLength={2000} value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Ceritakan momennya" className="isian" />
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="font-bold">
            Tanggal
            <input required type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} className="isian" />
          </label>
          <label className="font-bold">
            Nama kamu
            <input maxLength={60} value={oleh} onChange={(e) => setOleh(e.target.value)} placeholder="Dwi" className="isian" />
          </label>
        </div>
        <label className="font-bold">
          Program
          <select value={dariProker} onChange={(e) => setDariProker(e.target.value)} className="isian">
            {proker.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <div>
          <button disabled={Boolean(langkah) || items.length === 0} className="tombol bg-biru text-kertas">
            {langkah || "Terbitkan"}
          </button>
          <Info hasil={info} />
          {info?.ok && (
            <Link href="/dokumentasi" className="mt-3 inline-block font-bold underline">
              Lihat di Dokumentasi
            </Link>
          )}
          <p className="mt-4 text-sm">Foto bisa dilihat semua orang. Minta izin dulu, terutama untuk foto anak-anak.</p>
        </div>
      </div>
    </form>
  );
}
