"use client";

import { useState } from "react";
import Image from "next/image";
import type { Anggota } from "@/data/anggota";
import Motif, { type NamaMotif } from "@/components/Motif";
import { gayaFoto } from "@/lib/fokusFoto";

const motif: { nama: NamaMotif; kelas: string }[] = [
  { nama: "percik", kelas: "bg-tinta text-mentega" },
  { nama: "bunga", kelas: "bg-mentega text-jambon" },
  { nama: "kompas", kelas: "bg-biru text-[#f2603c]" },
  { nama: "semanggi", kelas: "bg-kunyit text-sawah" },
  { nama: "tangga", kelas: "bg-jambon text-tinta" },
  { nama: "panah", kelas: "bg-sawah text-mentega" },
];
// Urutan susunan 4 kolom: huruf m = motif, a = anggota
const pola = "amaaaamammaamaam";

type Petak = { jenis: "a"; a: Anggota } | { jenis: "m"; m: (typeof motif)[number] };

function susun(anggota: Anggota[]): Petak[] {
  const petak: Petak[] = [];
  let ia = 0;
  let im = 0;
  for (let i = 0; ia < anggota.length || petak.length % 4 !== 0 || im < motif.length; i++) {
    if (pola[i % pola.length] === "a" && ia < anggota.length) petak.push({ jenis: "a", a: anggota[ia++] });
    else petak.push({ jenis: "m", m: motif[im++ % motif.length] });
  }
  return petak;
}

// Mozaik beranda: foto anggota berselang gambar guntingan. Sentuh foto untuk melihat namanya.
export default function Mozaik({ anggota }: { anggota: Anggota[] }) {
  const [pilih, setPilih] = useState<Anggota | null>(null);
  const petak = susun(anggota);

  return (
    <div>
      <div className="grid grid-cols-4 overflow-hidden rounded-[18%/18%]">
        {petak.map((p, i) => {
          const tunda = { animationDelay: `${((i % 4) + Math.floor(i / 4)) * 70}ms` };
          if (p.jenis === "m") {
            return (
              <div key={i} style={tunda} className={`tempel aspect-square overflow-hidden ${p.m.kelas}`}>
                <Motif nama={p.m.nama} className={`size-full ${p.m.nama === "kompas" || p.m.nama === "tangga" ? "" : "p-[12%]"}`} />
              </div>
            );
          }
          const aktif = pilih?.nama === p.a.nama;
          return (
            <button
              key={i}
              type="button"
              style={tunda}
              onMouseEnter={() => setPilih(p.a)}
              onFocus={() => setPilih(p.a)}
              onClick={() => setPilih(p.a)}
              aria-label={`${p.a.nama}, ${p.a.jabatan}`}
              className="tempel relative aspect-square overflow-hidden bg-kertas text-tinta focus-visible:outline-offset-[-3px]"
            >
              {p.a.foto ? (
                <Image src={p.a.foto} alt="" fill sizes="(min-width: 1024px) 280px, 45vw" className="object-cover" style={gayaFoto(p.a.foto)} priority={i < 8} />
              ) : (
                <span className="font-display text-5xl">{p.a.nama.charAt(0)}</span>
              )}
              <span className={`absolute inset-0 border-[6px] border-kunyit ${aktif ? "" : "opacity-0"}`} />
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-4 min-h-14 text-center leading-snug">
        {pilih ? (
          <>
            <span className="font-display text-xl">{pilih.nama}</span>
            <br />
            {pilih.jabatan}, {pilih.prodi}
          </>
        ) : (
          "Sentuh fotonya untuk kenalan"
        )}
      </p>
    </div>
  );
}
