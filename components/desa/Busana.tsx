"use client";

import { useState } from "react";
import type { Karya } from "@/lib/karya";
import { urlFoto } from "@/lib/foto";
import IlustrasiBusana from "@/components/desa/IlustrasiBusana";

/* eslint-disable @next/next/no-img-element */

const GAGRAK = ["Yogyakarta", "Surakarta"] as const;

// Draf penjelasan. Diganti otomatis begitu prodi Bahasa Jawa mengisi karya Busana Jawa.
const draf = {
  Yogyakarta: [
    ["Penutup kepala", "Blangkon dengan mondolan, tonjolan bulat di belakang."],
    ["Atasan", "Surjan, sering bermotif lurik."],
    ["Wiru jarik", "Tepi putih kain diperlihatkan pada lipatan."],
  ],
  Surakarta: [
    ["Penutup kepala", "Blangkon trepes, rata di bagian belakang."],
    ["Atasan", "Beskap dengan kancing menyamping."],
    ["Wiru jarik", "Tepi putih kain dilipat ke dalam sehingga tidak terlihat."],
  ],
};

export default function Busana({ karya }: { karya: Karya[] }) {
  const [g, setG] = useState<(typeof GAGRAK)[number]>("Yogyakarta");
  const daftar = karya.filter((k) => k.golongan === g);

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="judul-bagian">Busana adat Jawa</h2>
        <div role="tablist" aria-label="Pilih gagrak" className="grid grid-cols-2 rounded-2xl bg-kertas p-1.5">
          {GAGRAK.map((x) => (
            <button key={x} role="tab" aria-selected={g === x} onClick={() => setG(x)} className={`min-h-12 rounded-xl px-6 font-bold ${g === x ? "bg-biru text-white" : ""}`}>
              {x === "Yogyakarta" ? "Jogja" : "Solo"}
            </button>
          ))}
        </div>
      </div>

      {daftar.length === 0 ? (
        <div className="mt-8 grid items-center gap-10 rounded-3xl bg-[#dbe7ff] p-8 md:grid-cols-[18rem_1fr] md:p-12 lg:gap-20">
          <IlustrasiBusana key={g} gagrak={g} className="tempel mx-auto w-56 md:w-full" />
          <div>
            <h3 className="font-display text-3xl md:text-4xl">Gagrak {g}</h3>
            <dl className="mt-5">
              {draf[g].map(([a, b]) => (
                <div key={a} className="border-t-2 border-tinta py-3.5">
                  <dt className="font-bold">{a}</dt>
                  <dd className="mt-1 text-lg">{b}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm">Gambar dan penjelasan sementara, menunggu materi dari prodi Bahasa Jawa.</p>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-16">
          {daftar.map((k) => (
            <article key={k.id} className="grid gap-8 md:grid-cols-2 lg:gap-16">
              <div className={`grid gap-3 ${k.gambar.length > 1 ? "grid-cols-2" : ""}`}>
                {k.gambar.map((f, i) => (
                  <a key={f} href={urlFoto(f, 1600)} target="_blank" rel="noopener noreferrer" className={i === 0 && k.gambar.length > 1 ? "col-span-2" : ""}>
                    <img src={urlFoto(f, i === 0 ? 1600 : 800)} alt={`${k.judul} ${i + 1}`} loading="lazy" className="w-full rounded-2xl bg-[#dbe7ff] object-contain" />
                  </a>
                ))}
              </div>
              <div>
                <h3 className="font-display text-3xl md:text-4xl">{k.judul}</h3>
                <p className="mt-4 text-lg leading-relaxed whitespace-pre-line">{k.isi}</p>
                {k.tambahan && (
                  <>
                    <h4 className="mt-6 font-bold">Kelengkapan</h4>
                    <ul className="mt-2 border-t-2 border-tinta">
                      {k.tambahan
                        .split("\n")
                        .filter((t) => t.trim())
                        .map((t, i) => (
                          <li key={i} className="border-b border-tinta/15 py-2.5">
                            {t}
                          </li>
                        ))}
                    </ul>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
