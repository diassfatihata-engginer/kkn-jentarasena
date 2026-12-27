"use client";

import { useEffect, useRef, useState } from "react";
import type { Posting } from "@/lib/sheet";
import { kunciPosting, urlFoto } from "@/lib/foto";
import { tanggalPanjang } from "@/lib/format";
import Logo from "@/components/Logo";

/* eslint-disable @next/next/no-img-element */

function Jendela({ p, tutup }: { p: Posting; tutup: () => void }) {
  const jendela = useRef<HTMLDialogElement>(null);
  const rel = useRef<HTMLDivElement>(null);
  const [ke, setKe] = useState(0);
  const [kabar, setKabar] = useState("");

  useEffect(() => {
    const d = jendela.current;
    d?.showModal();
    return () => d?.close();
  }, []);

  const geser = (n: number) => rel.current?.scrollTo({ left: n * rel.current.clientWidth, behavior: "smooth" });

  async function bagikan() {
    const url = `${location.origin}/dokumentasi#${kunciPosting(p.foto[0])}`;
    try {
      if (navigator.share) await navigator.share({ title: p.judul || "Jentarasena", url });
      else {
        await navigator.clipboard.writeText(url);
        setKabar("Tautan disalin");
      }
    } catch {
      // dibatalkan pengguna
    }
  }

  return (
    <dialog
      ref={jendela}
      onClose={tutup}
      onClick={(e) => e.target === jendela.current && tutup()}
      aria-label={p.judul || "Foto kegiatan"}
      className="m-auto max-h-[92dvh] w-[min(64rem,94vw)] overflow-y-auto rounded-3xl bg-latar text-tinta md:overflow-hidden"
    >
      <div className="md:grid md:h-[min(40rem,88dvh)] md:grid-cols-[1.35fr_1fr] md:grid-rows-[minmax(0,1fr)]">
        <div className="relative aspect-square min-h-0 bg-tinta md:aspect-auto">
          <div
            ref={rel}
            onScroll={(e) => setKe(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
            className="absolute inset-0 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
          >
            {p.foto.map((f, i) => (
              <img
                key={f}
                src={urlFoto(f, 1600)}
                alt={`${p.judul || "Foto kegiatan"} ${i + 1}`}
                className="h-full w-full shrink-0 snap-center object-contain"
              />
            ))}
          </div>
          {p.foto.length > 1 && (
            <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-3">
              <button type="button" onClick={() => geser(ke - 1)} disabled={ke === 0} className="tombol min-h-10 bg-kertas px-4">
                Sebelumnya
              </button>
              <span className="rounded-lg bg-tinta px-2 py-1 text-sm font-bold text-kertas tabular-nums">
                {ke + 1}/{p.foto.length}
              </span>
              <button type="button" onClick={() => geser(ke + 1)} disabled={ke === p.foto.length - 1} className="tombol min-h-10 bg-kertas px-4">
                Berikutnya
              </button>
            </div>
          )}
        </div>
        <div className="flex min-h-0 flex-col p-6 md:overflow-y-auto">
          <div className="flex items-center gap-3">
            <Logo className="size-11 shrink-0" />
            <p className="flex-1 leading-tight">
              <b>jentarasena</b>
              {p.proker && <span className="block text-sm">{p.proker}</span>}
            </p>
            <button type="button" onClick={tutup} className="min-h-11 px-2 font-bold underline">
              Tutup
            </button>
          </div>
          {p.judul && <h2 className="font-display mt-6 text-3xl leading-tight">{p.judul}</h2>}
          {p.caption && <p className="mt-3 leading-relaxed whitespace-pre-line">{p.caption}</p>}
          <p className="mt-4 text-sm">{[p.tanggal && tanggalPanjang(p.tanggal), p.oleh && `diunggah ${p.oleh}`].filter(Boolean).join(", ")}</p>
          <button type="button" onClick={bagikan} className="tombol mt-6 w-fit bg-kunyit">
            {kabar || "Bagikan"}
          </button>
        </div>
      </div>
    </dialog>
  );
}

// Kisi foto seperti profil Instagram. Ketuk untuk membuka foto dan caption.
export default function Galeri({ posting, saring = true }: { posting: Posting[]; saring?: boolean }) {
  const [buka, setBuka] = useState<Posting | null>(null);
  const [proker, setProker] = useState("");

  // Tautan yang dibagikan langsung membuka postingnya
  useEffect(() => {
    const dariTautan = () => {
      const k = location.hash.slice(1);
      const p = k && posting.find((x) => kunciPosting(x.foto[0]) === k);
      if (p) setBuka(p);
    };
    dariTautan();
    addEventListener("hashchange", dariTautan);
    return () => removeEventListener("hashchange", dariTautan);
  }, [posting]);

  const daftar = Array.from(new Set(posting.map((p) => p.proker).filter(Boolean)));
  const tampil = proker ? posting.filter((p) => p.proker === proker) : posting;

  return (
    <>
      {saring && daftar.length > 1 && (
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {["", ...daftar].map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={proker === d}
              onClick={() => setProker(d)}
              className={`tombol min-h-11 shrink-0 px-4 ${proker === d ? "bg-tinta text-kertas" : "bg-kertas"}`}
            >
              {d || "Semua"}
            </button>
          ))}
        </div>
      )}
      <ul className="grid grid-cols-3 gap-1 sm:gap-2">
        {tampil.map((p) => (
          <li key={p.foto[0]}>
            <button
              type="button"
              onClick={() => setBuka(p)}
              aria-label={`Buka ${p.judul || "foto"}`}
              className="group relative block aspect-square w-full cursor-pointer overflow-hidden rounded-md bg-kertas sm:rounded-xl"
            >
              <img
                src={urlFoto(p.foto[0])}
                alt={p.judul || "Foto kegiatan"}
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {p.foto.length > 1 && (
                <span className="absolute top-2 right-2 rounded-md bg-tinta px-1.5 text-xs font-bold text-kertas">{p.foto.length} foto</span>
              )}
              <span className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-tinta px-4 py-3 text-left font-bold text-kertas transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 sm:block">
                {p.judul || tanggalPanjang(p.tanggal)}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {buka && (
        <Jendela
          key={buka.foto[0]}
          p={buka}
          tutup={() => {
            setBuka(null);
            if (location.hash) history.replaceState(null, "", location.pathname);
          }}
        />
      )}
    </>
  );
}
