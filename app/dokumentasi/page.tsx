import { Suspense } from "react";
import Link from "next/link";
import { ambilData, tanggalPanjang, urlFoto } from "@/lib/sheet";

async function Galeri({ searchParams }: { searchParams: Promise<{ proker?: string }> }) {
  const { proker } = await searchParams;
  const hasil = await ambilData();
  if (!hasil.ok) {
    return <p className="mt-8 rounded-3xl bg-blush p-6 font-semibold">{hasil.pesan}</p>;
  }

  const semua = hasil.data.dokumentasi.slice().reverse(); // terbaru di atas
  const daftarProker = Array.from(new Set(semua.map((f) => f.proker).filter(Boolean)));
  const tampil = proker ? semua.filter((f) => f.proker === proker) : semua;

  return (
    <>
      {daftarProker.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/dokumentasi"
            className={`rounded-full px-4 py-2 text-sm font-semibold ${!proker ? "bg-ocean text-butter" : "bg-sky"}`}
          >
            Semua ({semua.length})
          </Link>
          {daftarProker.map((p) => (
            <Link
              key={p}
              href={`/dokumentasi?proker=${encodeURIComponent(p)}`}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${proker === p ? "bg-ocean text-butter" : "bg-sky"}`}
            >
              {p}
            </Link>
          ))}
        </div>
      )}

      {tampil.length === 0 ? (
        <p className="mt-8 rounded-3xl bg-white p-6 ring-2 ring-ocean">
          Belum ada foto. Foto akan muncul di sini setelah kegiatan didokumentasikan.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tampil.map((f, i) => (
            <figure key={`${f.fotoId}-${i}`} className="overflow-hidden rounded-3xl border-2 border-ocean bg-white">
              <a href={urlFoto(f.fotoId, 1600)} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={urlFoto(f.fotoId, 800)}
                  alt={f.caption || f.judul || "Dokumentasi kegiatan"}
                  loading="lazy"
                  className="aspect-[4/3] w-full bg-sky object-cover"
                />
              </a>
              <figcaption className="p-4">
                {f.judul && <p className="font-display text-lg font-bold">{f.judul}</p>}
                {f.caption && <p className="mt-1 text-sm">{f.caption}</p>}
                <p className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                  {f.tanggal && <span className="font-semibold">{tanggalPanjang(f.tanggal)}</span>}
                  {f.proker && <span className="rounded-full bg-butter px-3 py-1 font-semibold">{f.proker}</span>}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </>
  );
}

export default function DokumentasiPage({
  searchParams,
}: {
  searchParams: Promise<{ proker?: string }>;
}) {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="inline-block rounded-full bg-orange px-4 py-1 text-sm font-semibold">Dokumentasi</p>
      <h1 className="font-display mt-4 text-4xl font-extrabold md:text-6xl">Jurnal Perjalanan</h1>
      <p className="mt-3 max-w-2xl text-lg">
        Potret kegiatan kami bersama warga, lengkap dengan cerita singkat di baliknya.
      </p>
      <Suspense fallback={<p className="mt-8">Memuat foto...</p>}>
        <Galeri searchParams={searchParams} />
      </Suspense>
      <p className="mt-12 text-sm">
        Anggota kelompok?{" "}
        <Link href="/dokumentasi/upload" className="font-semibold underline">
          Tambah foto
        </Link>
      </p>
    </main>
  );
}
