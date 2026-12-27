import Image from "next/image";
import type { Anggota } from "@/data/anggota";
import Logo from "@/components/Logo";
import Motif, { type NamaMotif } from "@/components/Motif";
import Wordmark from "@/components/Wordmark";
import { gayaFoto } from "@/lib/fokusFoto";

const hias: { nama: NamaMotif; warna: string }[] = [
  { nama: "bintang", warna: "text-[#a3d34a]" },
  { nama: "bunga", warna: "text-jambon" },
  { nama: "percik", warna: "text-kunyit" },
  { nama: "semanggi", warna: "text-langit" },
];

// "/anggota/diaz.jpg" menjadi "Diaz". Tanpa foto, dipakai kata pertama nama.
export const panggilan = (a: Anggota) => {
  const n = a.foto.split("/").pop()?.replace(/\.\w+$/, "") || a.nama.split(" ")[0];
  return n.charAt(0).toUpperCase() + n.slice(1);
};

const dasar = "@container aura aspect-[397/617] w-full overflow-hidden rounded-[5%/3.2%] text-white";

function Sudut({ ke }: { ke: number }) {
  const h = hias[ke % hias.length];
  return (
    <>
      <Motif nama={h.nama} className={`absolute top-[14%] -left-[12%] -z-10 w-[38%] rotate-12 blur-[2px] ${h.warna}`} />
      <Motif nama="bunga" className="absolute -right-[12%] bottom-[22%] -z-10 w-[36%] text-[#b7d95e] blur-[2px]" />
    </>
  );
}

// Kartu tanda anggota navy, sisi depan. Ukuran huruf mengikuti lebar kartu.
export function KartuDepan({ a, ke }: { a: Anggota; ke: number }) {
  return (
    <div className={dasar}>
      <Sudut ke={ke} />
      <div className="flex items-center justify-between px-[7%] pt-[6%]">
        <Logo className="w-[14%]" />
        <Image src="/logo-uny.png" alt="" width={60} height={60} className="w-[13%]" draggable={false} />
      </div>
      <p className="font-display mt-[3cqw] text-center text-[9cqw] leading-[0.9] text-mentega">
        PLK mengabdi 2027
      </p>
      <div className="relative mx-auto mt-[4cqw] h-[57%] w-[74%] overflow-hidden rounded-t-full rounded-b-[8%] bg-langit">
        {a.foto ? (
          <Image src={a.foto} alt="" fill sizes="320px" className="object-cover" draggable={false} style={gayaFoto(a.foto, 0.5)} />
        ) : (
          <span className="font-display grid h-full place-items-center text-[40cqw] text-tinta">{a.nama.charAt(0)}</span>
        )}
      </div>
      <div className="absolute inset-x-[12%] bottom-[10.5%] -rotate-2 bg-mentega px-[4%] pt-[3.2cqw] pb-[1.6cqw] text-center text-tinta">
        <span className="font-display block text-[14cqw] leading-none">{panggilan(a)}</span>
        <span className="mt-[1.4cqw] block truncate text-[4.4cqw] leading-tight font-semibold">{a.prodi.replace("Pendidikan ", "")}</span>
      </div>
      <p className="absolute inset-x-0 bottom-[3.4%] text-center text-[6.4cqw] leading-none font-semibold text-mentega">{a.jabatan}</p>
    </div>
  );
}

export function KartuBelakang({ a, ke }: { a: Anggota; ke: number }) {
  return (
    <div className={`flex h-full flex-col p-[9%] text-left ${dasar}`}>
      <Sudut ke={ke} />
      <Wordmark className="w-full bg-gradient-to-r from-[#ffd9df] to-jambon" />
      <span className="font-display mt-auto text-[10.5cqw] leading-[1.1] text-mentega">{a.nama}</span>
      <span className="mt-[4cqw] mb-[6cqw] text-[5.8cqw] leading-snug">
        <b className="block">{a.jabatan}</b>
        {a.prodi}
        {a.fakultas && <span className="block">{a.fakultas}</span>}
      </span>
    </div>
  );
}
