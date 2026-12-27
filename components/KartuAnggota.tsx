import Image from "next/image";
import type { Anggota } from "@/data/anggota";
import Logo from "@/components/Logo";
import Motif, { type NamaMotif } from "@/components/Motif";
import { gayaFoto } from "@/lib/fokusFoto";

const gaya: { kelas: string; motif: NamaMotif; teksMotif: string }[] = [
  { kelas: "bg-biru text-kertas", motif: "matahari", teksMotif: "text-kunyit" },
  { kelas: "bg-jambon text-tinta", motif: "bintang", teksMotif: "text-kertas" },
  { kelas: "bg-kunyit text-tinta", motif: "gunung", teksMotif: "text-kertas" },
  { kelas: "bg-sawah text-tinta", motif: "padi", teksMotif: "text-kertas" },
];
export const gayaKartu = (i: number) => gaya[i % gaya.length];

// "/anggota/diaz.jpg" menjadi "Diaz". Tanpa foto, dipakai kata pertama nama.
export const panggilan = (a: Anggota) => {
  const n = a.foto.split("/").pop()?.replace(/\.\w+$/, "") || a.nama.split(" ")[0];
  return n.charAt(0).toUpperCase() + n.slice(1);
};

// Kartu tanda anggota, sisi depan. Ukuran huruf mengikuti lebar kartu.
export function KartuDepan({ a, ke }: { a: Anggota; ke: number }) {
  const g = gayaKartu(ke);
  return (
    <div className={`@container relative aspect-[5/7.4] w-full overflow-hidden rounded-[7%/5%] text-left ${g.kelas}`}>
      <div className="absolute inset-x-0 top-0 bottom-[24%] overflow-hidden bg-kertas">
        {a.foto ? (
          <Image src={a.foto} alt="" fill sizes="320px" className="object-cover" draggable={false} style={gayaFoto(a.foto, 0.45)} />
        ) : (
          <span className="font-display grid h-full place-items-center text-[40cqw] text-tinta">{a.nama.charAt(0)}</span>
        )}
      </div>
      <span className="absolute top-[3%] left-[5%] block w-[17%]">
        <Logo className="w-full" />
      </span>
      <Motif nama={g.motif} className={`absolute right-[4%] bottom-[17%] w-[27%] ${g.teksMotif}`} />
      <div className="absolute inset-x-0 bottom-0 flex h-[24%] flex-col justify-center px-[7%]">
        <span className="font-display text-[14cqw] leading-none">{panggilan(a)}</span>
        <span className="mt-[2cqw] text-[6cqw] leading-tight font-semibold">{a.jabatan}</span>
      </div>
    </div>
  );
}

export function KartuBelakang({ a, ke }: { a: Anggota; ke: number }) {
  const g = gayaKartu(ke);
  return (
    <div className={`@container relative flex aspect-[5/7.4] w-full flex-col overflow-hidden rounded-[7%/5%] p-[8%] text-left ${g.kelas}`}>
      <span className="font-display text-[10.5cqw] leading-[1.05]">{a.nama}</span>
      <span className="mt-[6cqw] text-[5.6cqw] leading-snug">
        <b className="block">{a.jabatan}</b>
        {a.prodi}
        {a.fakultas && <span className="block">{a.fakultas}</span>}
      </span>
      <Motif nama={g.motif} className={`mt-auto w-[58%] self-end ${g.teksMotif}`} />
    </div>
  );
}
