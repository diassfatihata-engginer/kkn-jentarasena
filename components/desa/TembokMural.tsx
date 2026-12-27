"use client";

import { useState } from "react";
import type { Karya } from "@/lib/karya";
import { urlFoto } from "@/lib/foto";
import Motif from "@/components/Motif";

/* eslint-disable @next/next/no-img-element */

const CAT = [
  ["Putih", "#f7f4ec"],
  ["Mentega", "#feeba9"],
  ["Langit", "#bcd2ff"],
  ["Jambon", "#fbc3cd"],
  ["Hijau muda", "#cfe3a0"],
];

function MuralContoh() {
  return (
    <div className="grid h-full grid-cols-6 items-center gap-[4%] px-[5%]">
      <Motif nama="tangga" className="text-[#f2603c]" />
      <Motif nama="bunga" className="scale-125 text-jambon" />
      <Motif nama="percik" className="text-kunyit" />
      <Motif nama="puzzle" className="text-sawah" />
      <Motif nama="bunga" className="scale-125 text-[#4a84e0]" />
      <Motif nama="semanggi" className="text-biru" />
    </div>
  );
}

// Rancangan mural ditempel ke gambar tembok, supaya warga bisa membayangkan hasilnya sebelum dilukis
export default function TembokMural({ mural }: { mural: Karya[] }) {
  const [ke, setKe] = useState(0);
  const [cat, setCat] = useState(0);
  const m = mural[ke];

  return (
    <>
      <section aria-label="Coba di tembok">
        <div className="relative overflow-hidden rounded-3xl bg-[#bfe0ff]">
          {/* Tembok */}
          <div className="relative mt-[9%] aspect-[16/8] transition-colors duration-500 sm:aspect-[16/6.4]" style={{ backgroundColor: CAT[cat][1] }}>
            <div className="absolute inset-x-0 -top-3 h-5 bg-[#a4553f]" />
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0_27px,rgb(0_0_0/0.07)_27px_29px)]" />
            <div key={m?.id ?? "contoh"} className="tempel absolute inset-x-[7%] inset-y-[9%]">
              {m?.gambar[0] ? <img src={urlFoto(m.gambar[0], 1600)} alt={`Rancangan ${m.judul} di tembok`} className="size-full object-contain mix-blend-multiply" /> : <MuralContoh />}
            </div>
          </div>
          <div className="h-[clamp(2.5rem,7vw,5rem)] bg-[#8a9a5b]" />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="font-bold">Warna tembok</span>
          {CAT.map(([nama, warna], i) => (
            <button key={nama} type="button" aria-label={nama} aria-pressed={cat === i} title={nama} onClick={() => setCat(i)} className={`size-11 rounded-full border-4 ${cat === i ? "border-biru" : "border-tinta/15"}`} style={{ background: warna }} />
          ))}
        </div>
      </section>

      {m ? (
        <>
          <section className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
            <div>
              <h2 className="judul-bagian">{m.judul}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed whitespace-pre-line">{m.isi}</p>
            </div>
            <dl className="self-start border-t-2 border-tinta">
              {[
                ["Status", m.status],
                ["Lokasi", m.tambahan],
                ["Perancang", m.oleh],
              ]
                .filter(([, b]) => b)
                .map(([a, b]) => (
                  <div key={a} className="grid grid-cols-[7rem_1fr] border-b border-tinta/15 py-3">
                    <dt className="font-bold">{a}</dt>
                    <dd className="whitespace-pre-line">{b}</dd>
                  </div>
                ))}
            </dl>
          </section>
          <section className="mt-16">
            <h2 className="judul-bagian">Semua rancangan</h2>
            <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
              {mural.map((x, i) => (
                <li key={x.id}>
                  <button
                    type="button"
                    aria-pressed={ke === i}
                    onClick={() => {
                      setKe(i);
                      scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`block w-full overflow-hidden rounded-2xl border-4 text-left ${ke === i ? "border-kunyit" : "border-transparent"}`}
                  >
                    {x.gambar[0] ? <img src={urlFoto(x.gambar[0])} alt="" loading="lazy" className="aspect-[4/3] w-full bg-kertas object-cover" /> : <span className="block aspect-[4/3] bg-kertas" />}
                    <span className="block px-2 py-3">
                      <b className="block">{x.judul}</b>
                      <span className="text-sm">Coba di tembok</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : (
        <section className="mt-12 max-w-2xl">
          <h2 className="judul-bagian">Rancangan pertama segera dipajang</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Gambar di atas hanya contoh. Tim Pendidikan Seni Rupa akan memajang desainnya di sini, supaya warga bisa melihat dan memberi masukan sebelum tembok dilukis.
          </p>
        </section>
      )}
    </>
  );
}
