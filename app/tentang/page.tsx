import type { Metadata } from "next";
import { kelompok } from "@/data/kelompok";
import Logo from "@/components/Logo";
import KepalaHalaman from "@/components/KepalaHalaman";
import Tahapan from "@/components/Tahapan";

export const metadata: Metadata = { title: "Tentang" };

export default function TentangPage() {
  return (
    <main>
      <KepalaHalaman judul={kelompok.makna} warna="jambon" motif="bintang">
        Itulah makna nama {kelompok.nama}, kelompok pengabdian mahasiswa {kelompok.universitas}.
      </KepalaHalaman>

      <section className="wadah grid items-center gap-10 pt-20 md:grid-cols-[1fr_18rem] lg:gap-20">
        <p className="max-w-2xl text-xl leading-relaxed">{kelompok.deskripsiPanjang}</p>
        <Logo hidup className="w-56 md:w-full" />
      </section>

      <section className="mt-20 bg-biru py-16 text-kertas">
        <div className="wadah grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="judul-bagian">Visi</h2>
            <p className="mt-4 text-xl leading-relaxed">{kelompok.visi}</p>
          </div>
          <div>
            <h2 className="judul-bagian">Tema pengabdian</h2>
            <p className="mt-4 text-xl leading-relaxed">{kelompok.tema}</p>
          </div>
        </div>
      </section>

      <section className="wadah grid gap-6 pt-20 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <h2 className="judul-bagian">Misi</h2>
        <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {kelompok.misi.map((m) => (
            <li key={m.judul}>
              <h3 className="font-display text-2xl leading-tight">{m.judul}</h3>
              <p className="mt-2 leading-relaxed">{m.isi}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wadah pt-20">
        <h2 className="judul-bagian">Tahapan kami</h2>
        <Tahapan />
      </section>

      <section className="wadah grid gap-14 pt-20 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="judul-bagian">Cara kami membagi waktu</h2>
          <dl className="mt-6">
            {kelompok.sistem.map((s) => (
              <div key={s.angka} className="border-t-2 border-tinta py-4">
                <dt className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="font-bold">{s.label}</span>
                  <span className="font-display text-2xl">{s.angka}</span>
                </dt>
                <dd className="mt-1">{s.ket}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="judul-bagian">Yang akan kami hasilkan</h2>
          <p className="mt-6 leading-relaxed">
            Sesuai Pedoman Pelaksanaan Pembelajaran Luar Kampus UNY. Hasilnya kami terbitkan bertahap di website ini.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-jambon">
            {kelompok.luaran.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
