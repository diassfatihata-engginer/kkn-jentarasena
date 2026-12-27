import Motif, { type NamaMotif } from "@/components/Motif";

export type Warna = "biru" | "jambon" | "kunyit" | "sawah";

export const latarWarna: Record<Warna, string> = {
  biru: "bg-biru text-kertas",
  jambon: "bg-jambon text-tinta",
  kunyit: "bg-kunyit text-tinta",
  sawah: "bg-sawah text-tinta",
};

// Kepala setiap halaman: satu warna logo dan satu gambar guntingan
export default function KepalaHalaman({
  judul,
  warna,
  motif,
  children,
}: {
  judul: string;
  warna: Warna;
  motif: NamaMotif;
  children?: React.ReactNode;
}) {
  return (
    <header className={`overflow-hidden ${latarWarna[warna]}`}>
      <div className="wadah grid items-stretch gap-6 sm:grid-cols-[1fr_auto]">
        <div className="py-12 md:py-20">
          <h1 className="judul-besar">{judul}</h1>
          {children && <div className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl">{children}</div>}
        </div>
        <Motif nama={motif} className="hidden size-56 self-end text-kertas sm:block lg:size-80" />
      </div>
    </header>
  );
}
