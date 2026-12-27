import type { Metadata } from "next";
import { Suspense } from "react";
import { ambilPublik } from "@/lib/sheet";
import KepalaHalaman from "@/components/KepalaHalaman";
import DaftarProker from "@/components/DaftarProker";
import { Memuat } from "@/components/Pesan";

export const metadata: Metadata = { title: "Program kerja" };

async function Isi() {
  const { proker } = await ambilPublik();
  const prodi = proker.filter((p) => p.jenis === "Prodi");
  return (
    <>
      <section className="grid gap-6 pt-16 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <div>
          <h2 className="judul-bagian">Program utama</h2>
          <p className="mt-3 leading-relaxed">Dikerjakan seluruh anggota.</p>
        </div>
        <DaftarProker daftar={proker.filter((p) => p.jenis === "Utama")} />
      </section>
      {Array.from(new Set(prodi.map((p) => p.kategori))).map((k) => (
        <section key={k} className="grid gap-6 pt-16 lg:grid-cols-[20rem_1fr] lg:gap-16">
          <h2 className="judul-bagian">{k}</h2>
          <DaftarProker daftar={prodi.filter((p) => p.kategori === k)} />
        </section>
      ))}
    </>
  );
}

export default function ProkerPage() {
  return (
    <main>
      <KepalaHalaman judul="Apa yang kami kerjakan" motif="percik" warnaMotif="text-kunyit">
        Semua program masih bisa menyesuaikan hasil observasi dan kebutuhan warga di lokasi pengabdian.
      </KepalaHalaman>
      <div className="wadah">
        <Suspense fallback={<Memuat apa="program" />}>
          <Isi />
        </Suspense>
      </div>
    </main>
  );
}
