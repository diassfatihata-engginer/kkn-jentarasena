import { Suspense } from "react";
import Link from "next/link";
import { kelompok } from "@/data/kelompok";
import { anggota } from "@/data/anggota";
import { ambilPublik } from "@/lib/sheet";
import LogoInteraktif from "@/components/LogoInteraktif";
import Wordmark from "@/components/Wordmark";
import Hiasan from "@/components/Hiasan";
import EmpatRuang from "@/components/desa/EmpatRuang";
import TeksMenyala from "@/components/TeksMenyala";
import BedahLogo from "@/components/BedahLogo";
import ProgresProker from "@/components/ProgresProker";
import Mozaik from "@/components/Mozaik";
import Galeri from "@/components/Galeri";
import { Memuat } from "@/components/Pesan";

async function Perkembangan() {
  const { proker, riwayat } = await ambilPublik();
  return <ProgresProker proker={proker} riwayat={riwayat} ringkas />;
}

async function FotoTerbaru() {
  const { posting } = await ambilPublik();
  if (!posting.length) return null;
  return (
    <section className="wadah pt-28">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="judul-bagian">Foto terbaru</h2>
        <Link href="/dokumentasi" className="font-bold underline underline-offset-4">
          Buka semua foto
        </Link>
      </div>
      <Galeri posting={posting.slice(0, 6)} saring={false} />
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <section className="aura overflow-hidden text-white">
        <Hiasan />
        <div className="wadah grid items-center gap-12 py-14 lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <h1>
              <Wordmark className="w-full max-w-[40rem] bg-gradient-to-br from-white via-[#ffdfe4] to-jambon" />
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed md:text-xl">
              {kelompok.tagline} Kami {anggota.length} mahasiswa {kelompok.universitas} yang belajar dan bekerja bersama warga {kelompok.lokasi ?? "desa"}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/desa" className="tombol bg-kunyit text-tinta">
                Buka ruang desa
              </Link>
              <Link href="/anggota" className="tombol bg-white text-tinta">
                Kenalan dengan kami
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[30rem] rounded-[2.5rem] bg-white p-[9%]">
            <LogoInteraktif />
          </div>
        </div>
      </section>

      <section className="wadah py-24 md:py-36">
        <TeksMenyala>{kelompok.deskripsiPanjang.split(". ")[0] + "."}</TeksMenyala>
      </section>

      <section className="wadah pb-24 md:pb-36">
        <h2 className="judul-bagian mb-8">Empat ruang untuk warga</h2>
        <EmpatRuang />
      </section>

      <section className="wadah" aria-label="Makna logo">
        <BedahLogo />
      </section>

      <section className="wadah grid gap-8 pt-28 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <div>
          <h2 className="judul-bagian">Sampai mana program kami</h2>
          <Link href="/progres" className="tombol mt-6 bg-tinta text-white">
            Lihat semua program
          </Link>
        </div>
        <Suspense fallback={<Memuat apa="perkembangan" />}>
          <Perkembangan />
        </Suspense>
      </section>

      <section className="aura mt-28 overflow-hidden text-white">
        <div className="wadah grid items-center gap-10 py-16 lg:grid-cols-[1fr_minmax(0,32rem)] lg:gap-16 lg:py-20">
          <div>
            <h2 className="judul-besar aksara pt-6 text-mentega">Kenalan, yuk</h2>
            <p className="mt-5 max-w-md text-xl leading-relaxed">
              {anggota.length} orang dari {new Set(anggota.map((a) => a.prodi)).size} program studi, satu kelompok.
            </p>
            <Link href="/anggota" className="tombol mt-8 bg-kunyit text-tinta">
              Buka kartu anggota
            </Link>
          </div>
          <Mozaik anggota={anggota} />
        </div>
      </section>

      <Suspense fallback={null}>
        <FotoTerbaru />
      </Suspense>
    </main>
  );
}
