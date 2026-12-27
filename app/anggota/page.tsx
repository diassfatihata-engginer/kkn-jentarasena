import type { Metadata } from "next";
import { anggota } from "@/data/anggota";
import Lanyard from "@/components/Lanyard";

export const metadata: Metadata = { title: "Anggota" };

export default function AnggotaPage() {
  const prodi = new Set(anggota.map((a) => a.prodi).filter(Boolean)).size;
  return (
    <main className="wadah pt-12 md:pt-20">
      <h1 className="judul-besar">Kenalan, yuk</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl">
        {anggota.length} mahasiswa dari {prodi} program studi. Pilih satu kartu untuk digantung.
      </p>
      <div className="mt-12">
        <Lanyard anggota={anggota} />
      </div>
    </main>
  );
}
