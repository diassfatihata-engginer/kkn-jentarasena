"use client";

import { useState } from "react";
import Link from "next/link";
import { isianKarya, type Karya, type RuangKarya } from "@/lib/karya";
import { urlFoto } from "@/lib/foto";
import { Info, kirim, type Hasil } from "@/components/ruang/bersama";
import { unggahSatu, type Cloudinary } from "@/components/ruang/unggah";

/* eslint-disable @next/next/no-img-element */

type Gambar = { kunci: string; preview: string; file?: File; alamat?: string };
const RUANG = Object.keys(isianKarya) as RuangKarya[];
const kosong = { id: "", golongan: "", judul: "", isi: "", tambahan: "", status: "" };

// Satu formulir untuk peta, busana, teks pranatacara, dan mural
export default function FormKarya({ karya, selesai }: { karya: Karya[]; selesai: () => void }) {
  const [ruang, setRuang] = useState<RuangKarya>("peta");
  const [v, setV] = useState(kosong);
  const [gambar, setGambar] = useState<Gambar[]>([]);
  const [oleh, setOleh] = useState("");
  const [langkah, setLangkah] = useState("");
  const [info, setInfo] = useState<Hasil | null>(null);
  const [yakin, setYakin] = useState("");

  const f = isianKarya[ruang];
  const daftar = karya.filter((k) => k.ruang === ruang);
  const isi = (n: keyof typeof kosong) => (e: { target: { value: string } }) => setV((l) => ({ ...l, [n]: e.target.value }));

  function bersihkan() {
    setV(kosong);
    setGambar([]);
  }
  function ubah(k: Karya) {
    setV({ id: k.id, golongan: k.golongan, judul: k.judul, isi: k.isi, tambahan: k.tambahan, status: k.status });
    setGambar(k.gambar.map((g) => ({ kunci: g, preview: urlFoto(g), alamat: g })));
    setInfo(null);
    document.getElementById("form-karya")?.scrollIntoView({ behavior: "smooth" });
  }

  async function simpan(e: React.FormEvent) {
    e.preventDefault();
    setInfo(null);
    setLangkah("Memeriksa izin...");
    try {
      const izin = await kirim({ aksi: "izin" });
      if (!izin.ok) throw new Error(izin.pesan);
      const alamat: string[] = [];
      for (const [i, g] of gambar.entries()) {
        if (!g.alamat) setLangkah(`Mengunggah gambar ${i + 1} dari ${gambar.length}...`);
        const a = g.alamat ?? (await unggahSatu(g.file!, izin.cloudinary as Cloudinary, ruang === "peta" ? 2600 : 1600));
        setGambar((l) => l.map((x) => (x.kunci === g.kunci ? { ...x, alamat: a } : x)));
        alamat.push(a);
      }
      setLangkah("Menyimpan...");
      const h = await kirim({ aksi: "simpanKarya", ruang, ...v, golongan: v.golongan || f.golongan?.pilihan[0] || "", status: v.status || f.status?.[0] || "", gambar: alamat, oleh });
      if (!h.ok) throw new Error(h.pesan);
      setInfo({ ok: true, pesan: `${v.judul} sudah tampil di website.` });
      bersihkan();
      selesai();
    } catch (err) {
      setInfo({ ok: false, pesan: err instanceof Error ? err.message : "Gagal menyimpan." });
    }
    setLangkah("");
  }

  async function hapus(k: Karya) {
    setLangkah("Menghapus...");
    const h = await kirim({ aksi: "hapusKarya", id: k.id });
    setInfo(h.ok ? { ok: true, pesan: `${k.judul} dihapus.` } : h);
    setYakin("");
    setLangkah("");
    if (h.ok) {
      if (v.id === k.id) bersihkan();
      selesai();
    }
  }

  return (
    <>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {RUANG.map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={ruang === r}
            onClick={() => {
              setRuang(r);
              bersihkan();
              setInfo(null);
            }}
            className={`rounded-xl px-4 py-3 text-left ${ruang === r ? "bg-biru text-white" : "bg-kertas"}`}
          >
            <b className="block">{isianKarya[r].nama}</b>
            <span className="text-sm">Prodi {isianKarya[r].prodi}</span>
          </button>
        ))}
      </div>

      <form id="form-karya" onSubmit={simpan} className="mt-8 grid scroll-mt-24 gap-5 sm:grid-cols-2">
        <h2 className="judul-bagian sm:col-span-2">{v.id ? `Ubah ${v.judul}` : `Tambah ${f.nama.toLowerCase()}`}</h2>
        {f.gambar && (
          <div className="sm:col-span-2">
            <p className="font-bold">{f.gambar}</p>
            <ul className="mt-2 flex flex-wrap gap-3">
              {gambar.map((g, i) => (
                <li key={g.kunci} className="w-32">
                  <img src={g.preview} alt={`Gambar ${i + 1}`} className="aspect-square w-full rounded-xl bg-kertas object-contain" />
                  <button type="button" disabled={Boolean(langkah)} onClick={() => setGambar((l) => l.filter((x) => x.kunci !== g.kunci))} className="min-h-9 w-full text-sm font-bold underline">
                    Hapus
                  </button>
                </li>
              ))}
              <li>
                <label className="grid size-32 cursor-pointer place-items-center rounded-xl border-2 border-dashed border-tinta/40 p-3 text-center font-bold focus-within:outline-3 focus-within:outline-kunyit">
                  Pilih gambar
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={Boolean(langkah)}
                    className="sr-only"
                    onChange={(e) => {
                      const baru = Array.from(e.target.files ?? []).map((file) => ({ kunci: crypto.randomUUID(), file, preview: URL.createObjectURL(file) }));
                      setGambar((l) => [...l, ...baru].slice(0, 10));
                      e.target.value = "";
                    }}
                  />
                </label>
              </li>
            </ul>
          </div>
        )}
        <label className="font-bold">
          {f.judul}
          <input required maxLength={120} value={v.judul} onChange={isi("judul")} className="isian" />
        </label>
        {f.golongan && (
          <label className="font-bold">
            {f.golongan.label}
            <select value={v.golongan || f.golongan.pilihan[0]} onChange={isi("golongan")} className="isian">
              {f.golongan.pilihan.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
        )}
        {f.status && (
          <label className="font-bold">
            Status
            <select value={v.status || f.status[0]} onChange={isi("status")} className="isian">
              {f.status.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
        )}
        <label className="font-bold sm:col-span-2">
          {f.isi}
          <textarea rows={f.panjang ? 10 : 5} maxLength={6000} value={v.isi} onChange={isi("isi")} className="isian" />
        </label>
        {f.tambahan && (
          <label className="font-bold sm:col-span-2">
            {f.tambahan}
            <textarea rows={f.panjang ? 8 : 3} maxLength={6000} value={v.tambahan} onChange={isi("tambahan")} className="isian" />
          </label>
        )}
        <label className="font-bold">
          Nama kamu
          <input maxLength={60} value={oleh} onChange={(e) => setOleh(e.target.value)} className="isian" />
        </label>
        <div className="sm:col-span-2">
          <button disabled={Boolean(langkah)} className="tombol bg-biru text-white">
            {langkah || (v.id ? "Simpan perubahan" : "Tampilkan di website")}
          </button>
          {v.id && (
            <button type="button" onClick={bersihkan} className="tombol ml-3 bg-kertas">
              Batal
            </button>
          )}
          <Info hasil={info} />
          {info?.ok && (
            <Link href={f.halaman} className="mt-3 inline-block font-bold underline">
              Lihat halamannya
            </Link>
          )}
        </div>
      </form>

      {daftar.length > 0 && (
        <section className="mt-14">
          <h2 className="judul-bagian">Yang sudah tampil</h2>
          <ul className="mt-5 border-t-2 border-tinta">
            {daftar.map((k) => (
              <li key={k.id} className="flex flex-wrap items-center gap-4 border-b border-tinta/15 py-3">
                {k.gambar[0] && <img src={urlFoto(k.gambar[0])} alt="" loading="lazy" className="size-16 rounded-lg bg-kertas object-cover" />}
                <span className="min-w-0 flex-1">
                  <b className="block truncate">{k.judul}</b>
                  <span className="text-sm">{[k.golongan, k.status].filter(Boolean).join(", ")}</span>
                </span>
                {yakin === k.id ? (
                  <>
                    <button type="button" disabled={Boolean(langkah)} onClick={() => hapus(k)} className="tombol min-h-11 bg-jambon px-4">
                      Ya, hapus
                    </button>
                    <button type="button" onClick={() => setYakin("")} className="tombol min-h-11 bg-kertas px-4">
                      Batal
                    </button>
                  </>
                ) : (
                  <>
                    <button type="button" onClick={() => ubah(k)} className="min-h-11 px-2 font-bold underline">
                      Ubah
                    </button>
                    <button type="button" onClick={() => setYakin(k.id)} className="min-h-11 px-2 font-bold underline">
                      Hapus
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
