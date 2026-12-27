import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ambilPublik } from "@/lib/sheet";
import { kelompok } from "@/data/kelompok";
import Galeri from "@/components/Galeri";
import Logo from "@/components/Logo";
import Pesan, { Memuat } from "@/components/Pesan";

export const metadata: Metadata = { title: "Dokumentasi" };

async function Isi() {
  const { posting, masalah } = await ambilPublik();
  if (masalah) return <Pesan judul="Foto belum bisa ditampilkan">Coba segarkan halaman beberapa saat lagi.</Pesan>;
  if (!posting.length) return <Pesan judul="Album ini masih kosong">Foto pertama muncul di sini setelah kegiatan dimulai.</Pesan>;
  return <Galeri posting={posting} />;
}

export default function DokumentasiPage() {
  return (
    <main className="wadah max-w-5xl pt-12 md:pt-16">
      <header className="mb-10 flex items-center gap-5 sm:gap-10">
        <Logo hidup className="size-24 shrink-0 sm:size-40" />
        <div>
          <h1 className="font-display text-4xl leading-none sm:text-6xl">Jurnal perjalanan</h1>
          <p className="mt-3 max-w-md leading-relaxed sm:text-lg">Potret kegiatan {kelompok.nama} bersama warga, dengan cerita di baliknya.</p>
          <Link href="/ruang?tab=foto" className="tombol mt-4 min-h-11 bg-kunyit px-4">
            Unggah foto
          </Link>
        </div>
      </header>
      <Suspense fallback={<Memuat apa="foto" />}>
        <Isi />
      </Suspense>
    </main>
  );
}
