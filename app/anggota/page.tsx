import Image from "next/image";
import { anggota } from "@/data/anggota";

export default function AnggotaPage() {
  const prodi = Array.from(new Set(anggota.map((a) => a.prodi).filter(Boolean)));

  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="inline-block rounded-full bg-blush px-4 py-1 text-sm font-semibold">Tim Kami</p>
      <h1 className="font-display mt-4 text-4xl font-extrabold md:text-6xl">Kenalan Yuk</h1>
      <p className="mt-3 max-w-2xl text-lg">
        {anggota.length} mahasiswa dari {prodi.length} program studi yang bergerak bersama untuk pengabdian.
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {prodi.map((p) => (
          <li key={p} className="rounded-full bg-sky px-3 py-1 text-xs font-semibold">
            {p}
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {anggota.map((a) => (
          <article key={a.nama} className="rounded-3xl border-2 border-ocean bg-white p-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sky">
              {a.foto ? (
                <Image
                  src={a.foto}
                  alt={a.nama}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
                  className="object-cover object-top"
                />
              ) : (
                <span className="font-display flex h-full items-center justify-center text-7xl font-extrabold">
                  {a.nama.charAt(0)}
                </span>
              )}
            </div>
            <h2 className="font-display mt-4 text-xl font-bold">{a.nama}</h2>
            <p className="mt-1 text-sm">
              {a.prodi ? `${a.prodi}${a.fakultas ? ` · ${a.fakultas}` : ""}` : "Data menyusul"}
            </p>
            <p className="mt-3 inline-block rounded-full bg-orange px-3 py-1 text-xs font-semibold">
              {a.jabatan}
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
