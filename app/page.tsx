import Image from "next/image";
import Link from "next/link";
import { kelompok } from "@/data/kelompok";
import { anggota } from "@/data/anggota";
import { proker } from "@/data/proker";
import ProkerCard from "@/components/ProkerCard";

export default function Home() {
  const jumlahProdi = new Set(anggota.map((a) => a.prodi).filter(Boolean)).size;
  const statistik = [
    [String(anggota.length), "Anggota"],
    [String(jumlahProdi), "Program Studi"],
    [String(proker.length), "Program Kerja"],
    [String(kelompok.targetJam), "Jam Pengabdian"],
  ];
  const unggulan = proker.filter((p) => p.jenis === "Utama").slice(0, 3);

  return (
    <main>
      {/* HERO */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="inline-block rounded-full bg-orange px-4 py-1 text-sm font-semibold">
            {kelompok.program} · {kelompok.periode}
          </p>
          <h1 className="font-display mt-5 text-5xl font-extrabold leading-tight md:text-7xl">
            Mengabdi dengan <span className="text-blush">hati</span>,<br />
            berkarya dengan <span className="text-pistachio">ide</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg">{kelompok.deskripsiSingkat}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/proker" className="rounded-full bg-ocean px-6 py-3 font-semibold text-butter">
              Lihat Proker
            </Link>
            <Link href="/tentang" className="rounded-full border-2 border-ocean px-6 py-3 font-semibold">
              Tentang Kami
            </Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm rounded-[2.5rem] bg-sky p-8">
          <Image
            src="/logo.png"
            alt={`Logo ${kelompok.nama}`}
            width={512}
            height={512}
            className="h-auto w-full"
            priority
          />
        </div>
      </section>

      {/* STATISTIK */}
      <section className="bg-sky py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 md:grid-cols-4">
          {statistik.map(([angka, label]) => (
            <div key={label} className="rounded-3xl bg-butter p-6 text-center">
              <p className="font-display text-4xl font-extrabold">{angka}</p>
              <p className="text-sm font-medium">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SISTEM PELAKSANAAN */}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <p className="inline-block rounded-full bg-blush px-4 py-1 text-sm font-semibold">Cara Kami Bergerak</p>
        <h2 className="font-display mt-4 text-3xl font-extrabold md:text-4xl">
          Pengabdian yang berjalan berdampingan dengan kuliah
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kelompok.sistem.map((s) => (
            <div key={s.angka} className="rounded-3xl border-2 border-ocean bg-white p-6">
              <p className="font-display text-3xl font-extrabold text-pistachio">{s.angka}</p>
              <p className="mt-1 font-semibold">{s.label}</p>
              <p className="mt-1 text-sm">{s.ket}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROKER UNGGULAN */}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-block rounded-full bg-pistachio px-4 py-1 text-sm font-semibold text-white">
              Program Kerja
            </p>
            <h2 className="font-display mt-4 text-3xl font-extrabold md:text-4xl">Yang sedang kami rancang</h2>
          </div>
          <Link href="/proker" className="font-semibold underline">
            Lihat semua
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {unggulan.map((p) => (
            <ProkerCard key={p.nama} p={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
