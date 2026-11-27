import Image from "next/image";
import { anggota } from "@/data/anggota";

export default function AnggotaPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="inline-block rounded-full bg-blush px-4 py-1 text-sm font-semibold">
        Tim Kami
      </p>
      <h1 className="font-display mt-4 text-4xl font-extrabold md:text-6xl">Kenalan Yuk</h1>
      <p className="mt-3 max-w-xl text-lg">
        Mahasiswa lintas bidang yang bergerak bersama untuk pengabdian.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {anggota.map((a) => (
          <article key={a.nama} className="rounded-3xl border-2 border-ocean bg-white p-5">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-sky">
              {a.foto ? (
                <Image src={a.foto} alt={a.nama} fill className="object-cover" sizes="400px" />
              ) : (
                <span className="font-display flex h-full items-center justify-center text-6xl font-extrabold">
                  {a.nama.charAt(0)}
                </span>
              )}
            </div>
            <h2 className="font-display mt-4 text-xl font-bold">{a.nama}</h2>
            <p className="text-sm">
              {a.prodi} · {a.fakultas}
            </p>
            <p className="mt-3 inline-block rounded-full bg-orange px-3 py-1 text-xs font-semibold">
              {a.jabatan}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {a.keahlian.map((k) => (
                <span key={k} className="rounded-full bg-butter px-3 py-1 text-xs font-medium">
                  {k}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}