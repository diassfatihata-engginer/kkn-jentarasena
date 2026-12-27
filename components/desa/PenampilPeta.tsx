"use client";

import { useRef, useState } from "react";
import type { Karya } from "@/lib/karya";
import { urlFoto } from "@/lib/foto";
import { tanggalPanjang } from "@/lib/format";

/* eslint-disable @next/next/no-img-element */

// Gambar peta di atas (bisa diperbesar dan digeser), penjelasannya di bawah
export default function PenampilPeta({ peta }: { peta: Karya[] }) {
  const [ke, setKe] = useState(0);
  const [hal, setHal] = useState(0);
  const [besar, setBesar] = useState(1);
  const layar = useRef<HTMLDivElement>(null);
  const seret = useRef<{ x: number; y: number; l: number; t: number } | null>(null);
  const p = peta[Math.min(ke, peta.length - 1)];
  const gambar = p.gambar[Math.min(hal, p.gambar.length - 1)];

  function atur(baru: number) {
    const l = layar.current;
    const n = Math.max(1, Math.min(5, baru));
    if (l) {
      // Titik tengah tetap di tengah saat diperbesar
      const cx = (l.scrollLeft + l.clientWidth / 2) / besar;
      const cy = (l.scrollTop + l.clientHeight / 2) / besar;
      requestAnimationFrame(() => l.scrollTo(cx * n - l.clientWidth / 2, cy * n - l.clientHeight / 2));
    }
    setBesar(n);
  }

  return (
    <article>
      {peta.length > 1 && (
        <div className="mb-5 flex flex-wrap gap-2">
          {peta.map((x, i) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={ke === i}
              onClick={() => {
                setKe(i);
                setHal(0);
                setBesar(1);
              }}
              className={`tombol min-h-11 px-4 ${ke === i ? "bg-biru text-white" : "bg-kertas"}`}
            >
              {x.judul}
            </button>
          ))}
        </div>
      )}

      {gambar && (
        <div className="relative overflow-hidden rounded-3xl bg-kertas">
          <div
            ref={layar}
            tabIndex={0}
            aria-label="Peta. Geser untuk melihat bagian lain."
            className="h-[min(38rem,72dvh)] cursor-grab overflow-auto active:cursor-grabbing"
            onPointerDown={(e) => {
              if (e.pointerType !== "mouse") return;
              e.preventDefault();
              e.currentTarget.setPointerCapture(e.pointerId);
              seret.current = { x: e.clientX, y: e.clientY, l: e.currentTarget.scrollLeft, t: e.currentTarget.scrollTop };
            }}
            onPointerMove={(e) => {
              const s = seret.current;
              if (s) e.currentTarget.scrollTo(s.l - (e.clientX - s.x), s.t - (e.clientY - s.y));
            }}
            onPointerUp={() => (seret.current = null)}
            onPointerCancel={() => (seret.current = null)}
          >
            <img src={urlFoto(gambar, 2600)} alt={p.judul} draggable={false} className="max-w-none object-contain" style={{ width: `${besar * 100}%`, height: `${besar * 100}%` }} />
          </div>
          <div className="absolute right-4 bottom-4 flex items-center gap-2">
            <button type="button" onClick={() => atur(besar - 0.75)} disabled={besar <= 1} aria-label="Perkecil" className="tombol size-12 bg-white p-0 text-2xl shadow">
              −
            </button>
            <button type="button" onClick={() => atur(besar + 0.75)} disabled={besar >= 5} aria-label="Perbesar" className="tombol size-12 bg-white p-0 text-2xl shadow">
              +
            </button>
            <a href={urlFoto(gambar, 2600)} target="_blank" rel="noopener noreferrer" className="tombol bg-biru text-white">
              Buka penuh
            </a>
          </div>
        </div>
      )}
      {p.gambar.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {p.gambar.map((g, i) => (
            <button key={g} type="button" onClick={() => setHal(i)} aria-label={`Lembar ${i + 1}`} aria-pressed={hal === i} className={`size-20 shrink-0 overflow-hidden rounded-xl border-4 ${hal === i ? "border-kunyit" : "border-transparent"}`}>
              <img src={urlFoto(g)} alt="" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <div>
          <h2 className="judul-bagian">{p.judul}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed whitespace-pre-line">{p.isi || "Penjelasan peta sedang disusun."}</p>
          <p className="mt-5 text-sm">{[p.golongan, p.diperbarui && `diperbarui ${tanggalPanjang(p.diperbarui)}`].filter(Boolean).join(", ")}</p>
        </div>
        {p.tambahan && (
          <div>
            <h3 className="font-display text-2xl">Keterangan simbol</h3>
            <ul className="mt-3 border-t-2 border-tinta">
              {p.tambahan
                .split("\n")
                .filter((t) => t.trim())
                .map((t, i) => (
                  <li key={i} className="border-b border-tinta/15 py-2.5">
                    {t}
                  </li>
                ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
