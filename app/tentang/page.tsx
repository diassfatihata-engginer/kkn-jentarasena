import Image from "next/image";
import { kelompok } from "@/data/kelompok";
import type { StatusTahap } from "@/data/kelompok";

const warnaTahap: Record<StatusTahap, string> = {
  selesai: "bg-pistachio text-white",
  berjalan: "bg-orange",
  akan: "bg-sky",
};
const labelTahap: Record<StatusTahap, string> = {
  selesai: "Selesai",
  berjalan: "Berjalan",
  akan: "Akan datang",
};

export default function TentangPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-14">
      <p className="inline-block rounded-full bg-orange px-4 py-1 text-sm font-semibold">Tentang Kami</p>
      <h1 className="font-display mt-4 text-4xl font-extrabold md:text-6xl">{kelompok.nama}</h1>
      <p className="mt-5 max-w-3xl text-lg">{kelompok.deskripsiPanjang}</p>

      {/* MAKNA NAMA & LOGO */}
      <section className="mt-10 grid items-center gap-6 rounded-3xl bg-sky p-7 md:grid-cols-[auto_1fr]">
        <Image src="/logo.png" alt={`Logo ${kelompok.nama}`} width={140} height={140} className="mx-auto" />
        <div>
          <h2 className="font-display text-2xl font-bold">Makna Nama</h2>
          <p className="mt-2">{kelompok.makna}</p>
          <h3 className="font-display mt-4 text-lg font-bold">Tentang Logo</h3>
          <p className="mt-1 text-sm">{kelompok.maknaLogo}</p>
        </div>
      </section>

      {/* VISI & TEMA */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border-2 border-ocean bg-white p-7">
          <h2 className="font-display text-2xl font-bold">Visi</h2>
          <p className="mt-2">{kelompok.visi}</p>
        </section>
        <section className="rounded-3xl bg-pistachio p-7 text-white">
          <h2 className="font-display text-2xl font-bold">Tema Pengabdian</h2>
          <p className="mt-2">{kelompok.tema}</p>
        </section>
      </div>

      {/* MISI */}
      <h2 className="font-display mt-12 text-3xl font-extrabold">Misi</h2>
      <ol className="mt-5 grid gap-4 md:grid-cols-2">
        {kelompok.misi.map((m, i) => (
          <li key={m.judul} className="flex gap-4 rounded-3xl border-2 border-ocean bg-white p-6">
            <span className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush text-lg font-extrabold">
              {i + 1}
            </span>
            <div>
              <p className="font-display text-lg font-bold">{m.judul}</p>
              <p className="mt-1 text-sm">{m.isi}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* SISTEM PELAKSANAAN */}
      <h2 className="font-display mt-12 text-3xl font-extrabold">Sistem Pelaksanaan</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kelompok.sistem.map((s) => (
          <div key={s.angka} className="rounded-3xl bg-butter p-6 ring-2 ring-ocean">
            <p className="font-display text-2xl font-extrabold">{s.angka}</p>
            <p className="mt-1 font-semibold">{s.label}</p>
            <p className="mt-1 text-sm">{s.ket}</p>
          </div>
        ))}
      </div>

      {/* TAHAPAN */}
      <h2 className="font-display mt-12 text-3xl font-extrabold">Perjalanan Kami</h2>
      <ol className="mt-5 space-y-3">
        {kelompok.tahapan.map((t, i) => (
          <li key={t.judul} className="flex items-start gap-4 rounded-3xl border-2 border-ocean bg-white p-5">
            <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ocean font-bold text-butter">
              {i + 1}
            </span>
            <div className="flex-1">
              <p className="font-display text-lg font-bold">{t.judul}</p>
              <p className="text-sm">{t.ket}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${warnaTahap[t.status]}`}>
              {labelTahap[t.status]}
            </span>
          </li>
        ))}
      </ol>

      {/* LUARAN */}
      <h2 className="font-display mt-12 text-3xl font-extrabold">Luaran Kegiatan</h2>
      <p className="mt-2 max-w-2xl text-sm">
        Sesuai Pedoman Pelaksanaan Pembelajaran Luar Kampus UNY, berikut luaran yang akan kami susun dan
        publikasikan bertahap di website ini.
      </p>
      <ul className="mt-5 flex flex-wrap gap-3">
        {kelompok.luaran.map((l) => (
          <li key={l} className="rounded-full bg-sky px-4 py-2 text-sm font-medium">
            {l}
          </li>
        ))}
      </ul>
    </main>
  );
}
